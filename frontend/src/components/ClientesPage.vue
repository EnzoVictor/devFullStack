<template>
  <div class="clientes-page-container">
    <header class="page-header">
      <h1>Lista de Clientes</h1>
      <router-link to="/clientes/novo" class="btn-add">
        <i class="fas fa-plus"></i> Novo Cliente
      </router-link>
    </header>

    <div class="search-bar">
      <input 
        type="text" 
        v-model="filtro" 
        placeholder="Buscar por nome, código, cidade ou CEP..."
        class="search-input"
        @keyup.enter="buscarClientes"
      >
      <button @click="buscarClientes" class="btn-search">
        <i class="fas fa-search"></i> Pesquisar
      </button>
    </div>

    <div class="table-container">
      <table class="clientes-table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nome</th>
            <th>Cidade</th>
            <th>CEP</th>
            <th class="actions-header">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="clientes.length === 0">
            <td colspan="5" class="no-data-row">Nenhum cliente encontrado.</td>
          </tr>
          <tr v-for="cliente in clientes" :key="cliente.ID" class="cliente-row">
            <td>{{ cliente.Codigo }}</td>
            <td>{{ cliente.Nome }}</td>
            <td>{{ cliente.Cidade }}</td>
            <td>{{ cliente.CEP }}</td>
            <td class="action-buttons">
              <router-link :to="`/clientes/editar/${cliente.ID}`" class="btn-action btn-edit">
                <i class="fas fa-pen"></i> Editar
              </router-link>
              <button @click="deletarCliente(cliente.ID)" class="btn-action btn-delete">
                <i class="fas fa-trash-alt"></i> Deletar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const clientes = ref([]);
const filtro = ref('');

const buscarClientes = async () => {
  try {
    const response = await axios.get('http://localhost:3000/api/clientes', {
      params: {
        filtro: filtro.value
      }
    });
    clientes.value = response.data;
  } catch (error) {
    console.error("Erro ao buscar clientes:", error);
  }
};

const deletarCliente = async (id) => {
  if (confirm('Tem certeza que deseja deletar este cliente?')) {
    try {
      await axios.delete(`http://localhost:3000/api/clientes/${id}`);
      clientes.value = clientes.value.filter(cliente => cliente.ID !== id);
      alert('Cliente deletado com sucesso!');
    } catch (error) {
      console.error("Erro ao deletar cliente:", error);
      alert('Erro ao deletar cliente.');
    }
  }
};

onMounted(() => {
  buscarClientes();
});
</script>


<style scoped>
/* Estilos globais para a página */
.clientes-page-container {
  max-width: 900px;
  margin: 2rem auto;
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  font-family: Arial, sans-serif;
}

/* Estilo do cabeçalho */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  border-bottom: 2px solid #e9ecef;
  padding-bottom: 1rem;
}

.page-header h1 {
  font-size: 2rem;
  color: #343a40;
}

/* Estilo do botão "Novo Cliente" */
.btn-add {
  background-color: #007bff;
  color: white;
  padding: 10px 20px;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.btn-add:hover {
  background-color: #0056b3;
}

/* Estilo da barra de pesquisa */
.search-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 2rem;
}

.search-input {
  flex-grow: 1;
  padding: 12px;
  border: 1px solid #ced4da;
  border-radius: 8px;
  font-size: 1rem;
}

.btn-search {
  background-color: #6c757d;
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-search:hover {
  background-color: #5a6268;
}

/* Estilo da tabela */
.table-container {
  overflow-x: auto;
}

.clientes-table {
  width: 100%;
  border-collapse: collapse;
}

.clientes-table thead {
  background-color: #e9ecef;
  color: #495057;
  text-align: left;
}

.clientes-table th, .clientes-table td {
  padding: 12px 15px;
  border: 1px solid #dee2e6;
  vertical-align: middle;
}

.clientes-table tbody tr:nth-child(even) {
  background-color: #f2f2f2;
}

.cliente-row:hover {
  background-color: #e2f0ff;
  transition: background-color 0.2s ease;
}

.no-data-row {
  text-align: center;
  font-style: italic;
  color: #6c757d;
  padding: 2rem;
}

/* Estilo dos botões de ação na tabela */
.action-buttons {
  white-space: nowrap;
}

.btn-action {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-right: 5px;
  text-decoration: none;
  font-weight: bold;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-action:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.btn-edit {
  background-color: #ffc107;
  color: #212529;
}

.btn-delete {
  background-color: #dc3545;
  color: white;
}
</style>