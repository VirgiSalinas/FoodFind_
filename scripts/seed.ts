import mongoose from "mongoose";
import { conectarDB } from "../src/config/db.js";
import { Categoria } from "../src/api/components/categoria/model.js";
import { Local } from "../src/api/components/local/model.js";
import { Plato } from "../src/api/components/plato/model.js";
import { Usuario } from "../src/api/components/usuario/model.js";
import { Resena } from "../src/api/components/resena/model.js";
import bcrypt from "bcrypt";

// El seed BORRA todas las categorías, locales, platos, usuarios y reseñas antes de cargar los de ejemplo.
// Por eso pide confirmación explícita, no corre con NODE_ENV=production
// y la contraseña del admin sale del .env (el repo es público).
function verificarPermiso(): string {
    if (process.env.NODE_ENV === "production") {
        console.error("El seed no se corre con NODE_ENV=production.");
        process.exit(1);
    }
    if (process.env.SEED_CONFIRMAR !== "si") {
        console.error("El seed borra todos los datos de la base. Para correrlo, poné SEED_CONFIRMAR=si en el .env.");
        process.exit(1);
    }
    const passwordAdmin = process.env.SEED_ADMIN_PASSWORD;
    if (!passwordAdmin || passwordAdmin.length < 8 || passwordAdmin.length > 72) {
        console.error("Falta SEED_ADMIN_PASSWORD en el .env (entre 8 y 72 caracteres).");
        process.exit(1);
    }
    return passwordAdmin;
}

async function seed(): Promise<void> {
    // Antes de conectarse: si falta la confirmación o la contraseña, corta sin tocar la base
    const passwordAdmin = verificarPermiso();

    try {
        await conectarDB();
        console.log(`Base: ${mongoose.connection.name} (${mongoose.connection.host})`);
        await Categoria.deleteMany({});
        const categorias = await Categoria.insertMany([
            { nombre: "Hamburguesas", icono: "hamburguesa" },
            { nombre: "Lomos", icono: "lomo" },
            { nombre: "Milanesas", icono: "milanesa" },
            { nombre: "Pizzas", icono: "pizza" },
        ]);
        console.log(`${categorias.length} categorías cargadas`);
        await Local.deleteMany({});
        const locales = await Local.insertMany([
            { nombre: "El Rincón del Parque", direccion: "Av. Costanera 120, Corrientes", portada: "/locales/rincon-parque.webp" },
            { nombre: "La Cancha Brava", direccion: "Calle Junín 450, Corrientes", portada: "/locales/cancha-brava.webp" },
            { nombre: "Sabores del Paraná", direccion: "San Lorenzo 810, Corrientes", portada: "/locales/sabores-parana.webp" },
            { nombre: "Punto y Aparte Grill", direccion: "Belgrano 1045, Corrientes", portada: "/locales/punto-aparte.webp" },
            { nombre: "El Buen Tenedor", direccion: "9 de Julio 620, Corrientes", portada: "/locales/buen-tenedor.webp" },
            { nombre: "La Esquina Dorada", direccion: "Catamarca 390, Corrientes", portada: "/locales/esquina-dorada.webp" },
        ]);
        console.log(`${locales.length} locales cargados`);
        await Plato.deleteMany({});
        const datos = [
            { nombre: "Hamburguesa Completa", descripcion: "Carne, queso, huevo, lechuga y tomate", precio: 9500, l: 0, c: 0 },
            { nombre: "Milanesa Napolitana", descripcion: "Con jamón, salsa y mozzarella", precio: 12000, l: 0, c: 2 },
            { nombre: "Pizza Muzzarela", descripcion: "Salsa de tomate, muzzarella y aceitunas", precio: 10500, l: 0, c: 3 },

            { nombre: "Lomo Completo", descripcion: "Con jamón, queso, huevo, lechuga y tomate", precio: 13000, l: 1, c: 1 },
            { nombre: "Hamburguesa Doble", descripcion: "Doble carne, cheddar y panceta", precio: 10000, l: 1, c: 0 },
            { nombre: "Milanesa a Caballo", descripcion: "Con dos huevos fritos y papas", precio: 11500, l: 1, c: 2 },


            { nombre: "Pizza Fugazzeta", descripcion: "Cebolla y muzzarella, rellena", precio: 11000, l: 2, c: 3 },
            { nombre: "Milanesa de Pollo", descripcion: "Con guarnición de papas", precio: 10500, l: 2, c: 2 },
            { nombre: "Lomo BBQ", descripcion: "Con salsa barbacoa y cebolla caramelizada", precio: 11000, l: 2, c: 1 },

            { nombre: "Hamburguesa Clásica", descripcion: "Carne, queso y pan de papa", precio: 8500, l: 3, c: 0 },
            { nombre: "Hamburguesa BBQ", descripcion: "Carne, cheddar, panceta y salsa BBQ", precio: 10500, l: 3, c: 0 },
            { nombre: "Milanesa Completa", descripcion: "Con jamón, queso, huevo y papas", precio: 12500, l: 3, c: 2 },
            { nombre: "Lomo Blue", descripcion: "Queso azul y rúcula", precio: 14000, l: 3, c: 1 },

            { nombre: "Pizza Napolitana", descripcion: "Muzzarella, tomate fresco y ajo", precio: 11500, l: 4, c: 3 },
            { nombre: "Hamburguesa Vegetariana", descripcion: "Medallón de lentejas y vegetales", precio: 9000, l: 4, c: 0 },
            { nombre: "Lomo Americano", descripcion: "Con cheddar y panceta", precio: 12800, l: 4, c: 1 },

            { nombre: "Pizza Calabresa", descripcion: "Con longaniza y muzzarella", precio: 12000, l: 5, c: 3 },
            { nombre: "Pizza Cuatro Quesos", descripcion: "Muzzarella, provolone, azul y parmesano", precio: 12500, l: 5, c: 3 },
            { nombre: "Lomo con Morrón Asado", descripcion: "Morrón asado", precio: 14500, l: 5, c: 1 },
            { nombre: "Milanesa Suiza", descripcion: "Con jamón y queso gratinado", precio: 11800, l: 5, c: 2 },
        ];
        const datosPlatos = datos.map((d) => ({
            nombre: d.nombre,
            descripcion: d.descripcion,
            precio: d.precio,
            local: locales[d.l]._id,
            categoria: categorias[d.c]._id,
        }));
        const platos = await Plato.insertMany(datosPlatos);
        console.log(`${datosPlatos.length} platos cargados`);

        await Usuario.deleteMany({});

        // Usuarios de ejemplo: contraseña conocida, para mostrar reseñas en la exposición
        const passwordHash = await bcrypt.hash("Clave1234", 10);
        // Admin: contraseña del .env, nunca escrita en el código
        const passwordAdminHash = await bcrypt.hash(passwordAdmin, 10);

        const usuarios = await Usuario.insertMany([
            {
                nombre: "Admin",
                email: "admin@correo.com",
                password: passwordAdminHash,
                rol: "admin",
            },
            {
                nombre: "Lucía Fernández",
                email: "lucia@correo.com",
                password: passwordHash,
                rol: "usuario",
            },
            {
                nombre: "Mateo Gómez",
                email: "mateo@correo.com",
                password: passwordHash,
                rol: "usuario",
            },
            {
                nombre: "Sofía Martínez",
                email: "sofia@correo.com",
                password: passwordHash,
                rol: "usuario",
            },
            {
                nombre: "Lucas Rodríguez",
                email: "lucas@correo.com",
                password: passwordHash,
                rol: "usuario",
            },
            {
                nombre: "Valentina López",
                email: "valentina@correo.com",
                password: passwordHash,
                rol: "usuario",
            },
        ]);
        console.log(`${usuarios.length} usuario(s) cargado(s)`);

        await Resena.deleteMany({});
        const datosResenas = [
            { puntuacion: 5, comentario: "Excelente hamburguesa, muy completa y abundante.", u: 1, p: 0 },
            { puntuacion: 4, comentario: "Muy rica, el punto de la carne estaba perfecto.", u: 2, p: 0 },
            { puntuacion: 2, comentario: "Llegó un poco fría y el pan algo aplastado.", u: 3, p: 0 },
            { puntuacion: 4, comentario: "Buena relación precio-calidad, volvería a pedir.", u: 4, p: 0 },
            { puntuacion: 5, comentario: "Enorme y súper tierna, se corta con tenedor.", u: 1, p: 1 },
            { puntuacion: 4, comentario: "Muy buena milanesa, llegó calentita y con buenas papas.", u: 2, p: 1 },
            { puntuacion: 4, comentario: "Abundante mozzarella y salsa casera muy rica.", u: 5, p: 1 },
            { puntuacion: 3, comentario: "La pizza estaba rica, pero tardó un poco más de lo esperado.", u: 3, p: 2 },
            { puntuacion: 3, comentario: "Cumple, aunque le faltaba un poco más de queso.", u: 5, p: 2 },
            { puntuacion: 5, comentario: "La mejor doble cheddar que probé, súper recomendable.", u: 4, p: 4 },
            { puntuacion: 5, comentario: "Tremenda porción de panceta crocante y cheddar.", u: 1, p: 4 },
            { puntuacion: 1, comentario: "Me cayó pesada y vino muy salada esta vez.", u: 2, p: 4 },
            { puntuacion: 2, comentario: "La milanesa vino un poco seca y los huevos muy cocidos.", u: 5, p: 5 },
            { puntuacion: 4, comentario: "Bien abundante, ideal para cuando tenés mucho hambre.", u: 3, p: 5 },
            { puntuacion: 5, comentario: "Increíble cantidad de cebolla caramelizada y queso.", u: 2, p: 6 },
            { puntuacion: 1, comentario: "Muy básica para el precio, casi sin aderezos.", u: 4, p: 9 },
            { puntuacion: 5, comentario: "Impecable todo, las papas fritas llegaron súper crocantes.", u: 1, p: 11 },
            { puntuacion: 4, comentario: "Muy buen sabor de la longaniza, masa finita.", u: 3, p: 16 },
        ];
        const resenasMap = datosResenas.map((d) => ({
            puntuacion: d.puntuacion,
            comentario: d.comentario,
            usuario: usuarios[d.u]._id,
            plato: platos[d.p]._id,
        }));

        const resenas = await Resena.insertMany(resenasMap);
        console.log(`${resenas.length} reseñas cargadas`);

    } catch (error) {
        console.error("Falló el seed:", error);
        throw error;
    } finally {
        await mongoose.disconnect();
        console.log("Desconectado");
    }
}

seed();