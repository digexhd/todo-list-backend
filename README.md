# Todo List App – Frontend + Backend

Aplicação completa de gerenciamento de tarefas com **Node.js + Express (backend)** e **HTML/CSS/JavaScript (frontend)**.

---

## 🚀 Funcionalidades

- Criar tarefas  
- Listar tarefas  
- Editar tarefas  
- Deletar tarefas  
- Marcar como concluída  
- Definir prioridade  
- Persistência com **LocalStorage** no frontend  
- Comunicação com backend via **HTTP (CORS habilitado)**

---

## 📁 Estrutura do Projeto

```
/projeto
  ├── backend/
  │    ├── server.js
  │    ├── package.json
  │    └── package-lock.json
  └── index.html
```

---

## 🛠️ Como Executar a Aplicação

### ▶️ 1. Backend (Node.js + Express)

1. Entre na pasta do backend:
   ```bash
   cd backend
   ```

2. Instale dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor:
   ```bash
   node server.js
   ```

4. O backend estará rodando em:
   ```
   http://localhost:3000/tarefas
   ```

---

### 🌐 2. Frontend (index.html)

Basta abrir o arquivo:

```
index.html
```

no navegador (Chrome recomendado).

O frontend fará requisições HTTP para o backend e também salvará as tarefas no **LocalStorage**.

---

## 🌍 Rotas da API

### **POST /tarefas**
Cria uma nova tarefa.

**Body:**
```json
{
  "titulo": "Estudar",
  "descricao": "Revisar JavaScript",
  "concluida": false,
  "prioridade": "alta"
}
```

### **GET /tarefas**
Lista todas as tarefas.

### **PUT /tarefas/:id**
Atualiza uma tarefa.

### **DELETE /tarefas/:id**
Remove uma tarefa.

---

## 📘 Diagrama de Caso de Uso

```
            +----------------+
            |   Usuário      |
            +----------------+
                 |   ^
     -------------------------------
     |      |       |        |
 Criar  Listar   Editar   Excluir
 Tarefa Tarefas Tarefa   Tarefa
```

---

## 🧩 Diagrama de Classes (Lógico)

```
+----------------------+
|       Tarefa         |
+----------------------+
| id: number           |
| titulo: string       |
| descricao: string    |
| concluida: boolean   |
| prioridade: string   |
+----------------------+
```

---

## 📦 Tecnologias Utilizadas

- **Node.js**
- **Express.js**
- **CORS**
- **HTML5**
- **CSS3**
- **JavaScript Vanilla**
- **LocalStorage**

---

## ✨ Autor
Diego Dias
Projeto desenvolvido com auxílio do ChatGPT para fins didáticos.
