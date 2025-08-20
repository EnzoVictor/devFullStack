<template>
  <div class="cliente-form-container">
    <h1>{{ isEditing ? 'Editar Cliente' : 'Cadastrar Novo Cliente' }}</h1>
    
    <form @submit.prevent="salvarCliente">
      <div class="form-group">
        <label for="codigo">Código:</label>
        <input type="text" id="codigo" v-model="cliente.Codigo" required>
      </div>

      <div class="form-group">
        <label for="nome">Nome:</label>
        <input type="text" id="nome" v-model="cliente.Nome" required>
      </div>

      <div class="form-group">
        <label for="cpf_cnpj">CPF/CNPJ:</label>
        <input type="text" id="cpf_cnpj" v-model="cliente.CPF_CNPJ" required>
      </div>

      <div class="form-group">
        <label for="cep">CEP:</label>
        <input type="number" id="cep" v-model="cliente.CEP" @blur="buscarCep" required>
      </div>

      <div class="form-group">
        <label for="logradouro">Logradouro:</label>
        <input type="text" id="logradouro" v-model="cliente.Logradouro">
      </div>

      <div class="form-group">
        <label for="bairro">Bairro:</label>
        <input type="text" id="bairro" v-model="cliente.Bairro">
      </div>

      <div class="form-group">
        <label for="cidade">Cidade:</label>
        <input type="text" id="cidade" v-model="cliente.Cidade">
      </div>
      
      <div class="form-group">
        <label for="uf">UF:</label>
        <input type="text" id="uf" v-model="cliente.UF">
      </div>

      <div class="form-group">
        <label for="complemento">Complemento:</label>
        <input type="text" id="complemento" v-model="cliente.Complemento">
      </div>

      <div class="form-group">
        <label for="numero">Número:</label>
        <input type="text" id="numero" v-model="cliente.Numero">
      </div>
      
      <div class="form-group">
        <label for="fone">Telefone:</label>
        <input type="text" id="fone" v-model="cliente.Fone">
      </div>

      <div class="form-group">
        <label for="limiteCredito">Limite de Crédito:</label>
        <input type="number" id="limiteCredito" v-model="cliente.LimiteCredito" step="0.01">
      </div>
      
      <div class="form-group">
        <label for="validade">Validade:</label>
        <input type="date" id="validade" v-model="cliente.Validade">
      </div>

      <button type="submit">{{ isEditing ? 'Salvar Alterações' : 'Cadastrar' }}</button>
      <button type="button" @click="cancelar">Cancelar</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios'; // <-- Importe o axios aqui

const route = useRoute();
const router = useRouter();
const cliente = ref({});
const isEditing = computed(() => !!route.params.id);

// Função para buscar dados do CEP
const buscarCep = async () => {
  if (cliente.value.CEP && cliente.value.CEP.length === 8) {
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cliente.value.CEP}/json/`);
      const data = await response.json();
      
      if (!data.erro) {
        cliente.value.Logradouro = data.logradouro;
        cliente.value.Bairro = data.bairro;
        cliente.value.Cidade = data.localidade;
        cliente.value.UF = data.uf;
      } else {
        alert('CEP não encontrado.');
      }
    } catch (error) {
      console.error("Erro ao buscar CEP:", error);
    }
  }
};

// Função para carregar dados do cliente em modo de edição
const carregarCliente = async () => {
  if (isEditing.value) {
    const clienteId = route.params.id;
    try {
      const response = await axios.get(`http://localhost:3000/api/clientes/${clienteId}`);
      cliente.value = response.data;
    } catch (error) {
      console.error("Erro ao carregar cliente:", error);
    }
  }
};

// <--- ADICIONE A LÓGICA DE SALVAR AQUI ABAIXO --->
const salvarCliente = async () => {
  try {
    if (isEditing.value) {
      // Lógica para UPDATE
      await axios.put(`http://localhost:3000/api/clientes/${route.params.id}`, cliente.value);
      alert('Cliente atualizado com sucesso!');
    } else {
      // Lógica para CREATE
      await axios.post('http://localhost:3000/api/clientes', cliente.value);
      alert('Cliente cadastrado com sucesso!');
    }
    router.push('/'); // Redireciona para a página de listagem
  } catch (error) {
    console.error("Erro ao salvar cliente:", error);
    alert('Erro ao salvar cliente.');
  }
};

const cancelar = () => {
  router.push('/'); // Redireciona para a página de listagem
};

onMounted(() => {
  carregarCliente();
});
</script>

<style scoped>
/* Adicione estilos para o formulário aqui para melhorar a aparência */
.cliente-form-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.form-group {
  margin-bottom: 15px;
}
label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
}
input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}
</style>