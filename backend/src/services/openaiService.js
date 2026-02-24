const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.analyzeTaskWithAI = async (titulo, descricao) => {
  const prompt = `
Classifique a seguinte tarefa.

Responda APENAS em JSON no formato:
{
  "categoria": "Estudo | Trabalho | Pessoal | Outro",
  "dificuldade": "Baixa | Média | Alta",
  "proximo_passo": "Sugestão objetiva"
}

Tarefa:
Título: ${titulo}
Descrição: ${descricao}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Você é um assistente que responde apenas JSON válido." },
      { role: "user", content: prompt }
    ],
    temperature: 0.2,
  });

  const content = response.choices[0].message.content;

  try {
    return JSON.parse(content);
  } catch (error) {
    throw new Error("Resposta inválida da OpenAI");
  }
};