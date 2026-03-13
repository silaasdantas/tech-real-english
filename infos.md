Tema
↓
IA gera roteiro
↓
Script normalizado
↓
Voz Lorena + Yan
↓
Áudios gerados
↓
FFmpeg concatena
↓
🎧 Episódio final

Dependências principais

openai → chamar modelo e TTS

dotenv → ler variáveis do .env

zod → validar estrutura dos dados

Dependências de desenvolvimento

typescript → escrever código com tipos

tsx → rodar TypeScript sem build manual

@types/node → tipagens do Node

--validar pacotes
npm ls --depth=0

Pipeline de geração — correto

Seu fluxo agora é:

prompt
↓
OpenAI
↓
extração JSON
↓
JSON.parse
↓
validação Zod
↓
salvar episódio
