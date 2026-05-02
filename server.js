require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/generar-ensayo", (req, res) => {
    const { tema, numParrafos } = req.body;
    const n = parseInt(numParrafos) || 3;

    if (!tema) return res.json({ resultado: "Escribe un tema primero." });

    // Componentes del ensayo detallado
    const titulo = `TÍTULO: PERSPECTIVAS ACADÉMICAS SOBRE ${tema.toUpperCase()}\n\n`;
    
    const intro = `INTRODUCCIÓN:\nEn el contexto de la educación superior, el estudio de "${tema}" ha adquirido una relevancia fundamental. Este análisis se propone examinar las diversas capas que componen este fenómeno, reconociendo que su impacto trasciende lo meramente teórico para influir en la práctica social y científica actual.\n\n`;
    
    const baseDesarrollo = [
        `DESARROLLO (Marco Teórico):\nAl profundizar en ${tema}, es imperativo considerar las bases conceptuales que lo sustentan. Diversas corrientes de pensamiento sugieren que este fenómeno no es estático, sino que evoluciona conforme cambian las dinámicas culturales y tecnológicas de nuestro entorno.\n\n`,
        `DESARROLLO (Impacto y Relevancia):\nAsimismo, la aplicación práctica de ${tema} en la sociedad moderna demuestra una interconexión compleja entre la teoría y la realidad. Este eje permite a los investigadores cuestionar paradigmas establecidos y proponer soluciones innovadoras a problemas contemporáneos.\n\n`,
        `DESARROLLO (Análisis Crítico):\nDesde una postura crítica, es necesario mencionar que el debate sobre ${tema} permanece abierto. La existencia de múltiples interpretaciones enriquece el campo académico, obligando a una revisión constante de la bibliografía y de los métodos de investigación empleados hasta la fecha.\n\n`,
        `DESARROLLO (Contextualización):\nFinalmente, no se puede ignorar que ${tema} se sitúa en un marco histórico específico. Comprender sus antecedentes permite valorar mejor sus alcances actuales y prever las tendencias que marcarán su desarrollo en los próximos años dentro de la comunidad intelectual.\n\n`
    ];

    const conclusion = `CONCLUSIÓN:\nEn conclusión, es evidente que ${tema} representa un pilar central en el debate académico de hoy. La capacidad de integrar estos diversos párrafos de análisis garantiza una visión integral del tema, esencial para cualquier estudiante en su segundo semestre de formación universitaria.`;

    // CONSTRUCCIÓN DINÁMICA
    let ensayoFinal = titulo + intro;
    
    // Añade tantos párrafos de desarrollo como se necesiten (hasta agotar la base)
    const parrafosDesarrolloNecesarios = n - 2; 
    for (let i = 0; i < parrafosDesarrolloNecesarios; i++) {
        // Usa los párrafos base o repite con variaciones si pide muchos
        const parrafo = baseDesarrollo[i % baseDesarrollo.length];
        ensayoFinal += parrafo;
    }

    ensayoFinal += conclusion;

    res.json({ resultado: ensayoFinal });
});

app.listen(PORT, () => console.log(`Servidor activo en http://localhost:3000`));