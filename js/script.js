// Seleciona todas as divs de dias
const dias = document.querySelectorAll('.dias');
let indexAtual = 0;

const campoAdicional = document.querySelector('.execicioAmais');

// Nomes dos dias para usar como chave no localStorage
const diasNomes = ['segunda', 'terca', 'quarta', 'quinta', 'sexta'];

// Carrega exercícios salvos ao abrir a página
function carregarExercicios() {
    const dados = JSON.parse(localStorage.getItem('treinos')) || {};

    diasNomes.forEach((diaNome, index) => {
        const diaDiv = dias[index].querySelector('.adicionado');
        const exercicios = dados[diaNome] || [];

        exercicios.forEach(ex => {
            const div = document.createElement('div');
            div.classList.add('exercicio-salvo');
            div.innerHTML = `
                <div class="exercicio-salvo-info">
                    <p><strong>${ex.treino}</strong></p>
                    <p>Repetições: ${ex.repeticao} | Peso: ${ex.peso}</p>
                </div>
                <button class="btn-x" onclick="removerExercicioSalvo(this)">X</button>
            `;
            diaDiv.appendChild(div);
        });
    });
}

// Salva todos os exercícios no localStorage
function salvarExercicios() {
    const dados = {};

    diasNomes.forEach((diaNome, index) => {
        const diaDiv = dias[index].querySelector('.adicionado');
        const exerciciosSalvos = diaDiv.querySelectorAll('.exercicio-salvo');
        const lista = [];

        exerciciosSalvos.forEach(ex => {
            const treino = ex.querySelector('strong').textContent;
            const texto = ex.querySelectorAll('p')[1].textContent;
            const repMatch = texto.match(/Repetições: (.+?) \|/);
            const pesoMatch = texto.match(/Peso: (.+)/);
            lista.push({
                treino: treino,
                repeticao: repMatch ? repMatch[1] : '',
                peso: pesoMatch ? pesoMatch[1] : ''
            });
        });

        dados[diaNome] = lista;
    });

    localStorage.setItem('treinos', JSON.stringify(dados));
}

// Função que atualiza qual dia deve aparecer
function atualizarDia() {
    dias.forEach((dia, index) => {
        if (index === indexAtual) {
            dia.classList.add('aparecer');
        } else {
            dia.classList.remove('aparecer');
        }
    });
}

function direito() {
    indexAtual++;
    if (indexAtual >= dias.length) {
        indexAtual = 0;
    }
    atualizarDia();
}

function esquerdo() {
    indexAtual--;
    if (indexAtual < 0) {
        indexAtual = dias.length - 1;
    }
    atualizarDia();
}

function chamar() {
    document.querySelector('.adicionando-background').style.display = 'block';
}

function adicionarExercico() {
    campoAdicional.innerHTML += `<div class="exercicio">
                    <select name="selecione_treino" id="">
                        <option value="treino">Supino reto</option>
                        <option value="treino">Supino 45</option>
                        <option value="treino">Supino declinado</option>
                        <option value="treino">crossowver</option>
                        <option value="treino">elevação lateral</option>
                        <option value="treino">elevação frontal</option>
                        <option value="treino">tricps na polia</option>
                        <option value="treino">tricps inverso</option>
                        <option value="treino">abdone inferior</option>
                        <option value="treino">abdone superior</option>
                        <option value="treino">trapezio</option>
                        <option value="treino">Puxada Frontal (Pulley)</option>
                        <option value="treino">Remada Curvada</option>
                        <option value="treino">Remada Baixa</option>
                        <option value="treino">Rosca direta</option>
                        <option value="treino">Rosca scott</option>
                        <option value="treino">Rosca inclinada</option>
                        <option value="treino">Agachamento</option>
                        <option value="treino">Leg 45</option>
                        <option value="treino">Cadeira extensora</option>
                        <option value="treino">Stiff</option>
                        <option value="treino">Mesa flexora</option>
                        <option value="treino">pantorilha sentado</option>
                        <option value="treino">pantorilha em pé</option>
                    </select>
                    <input type="number" name="repeticao" placeholder="repetição">
                    <input type="number" name="peso" placeholder="peso">
                    <button onclick="removerExercico(this)">-</button>
                </div>`;
}

function removerExercico(botao) {
    botao.closest('.exercicio').remove();
}

function removerExercicioSalvo(botao) {
    botao.closest('.exercicio-salvo').remove();
    salvarExercicios();
}

// Finalizar: salva exercícios no dia e no localStorage
document.querySelector('input[name="finalizar"][value="finalizar"]').addEventListener('click', () => {
    const exercicios = document.querySelectorAll('.conteiner-erxecicio .exercicio');

    if (exercicios.length > 0) {
        const diaAtivo = dias[indexAtual].querySelector('.adicionado');

        exercicios.forEach(exercicio => {
            const treino = exercicio.querySelector('select').options[exercicio.querySelector('select').selectedIndex].text;
            const repeticao = exercicio.querySelector('input[name="repeticao"]').value;
            const peso = exercicio.querySelector('input[name="peso"]').value;

            const div = document.createElement('div');
            div.classList.add('exercicio-salvo');
            div.innerHTML = `
                <div class="exercicio-salvo-info">
                    <p><strong>${treino}</strong></p>
                    <p>Repetições: ${repeticao} | Peso: ${peso}</p>
                </div>
                <button class="btn-x" onclick="removerExercicioSalvo(this)">X</button>
            `;
            diaAtivo.appendChild(div);
        });

        salvarExercicios();
    }

    document.querySelector('.conteiner-erxecicio .exercicio select').selectedIndex = 0;
    document.querySelector('.conteiner-erxecicio .exercicio input[name="repeticao"]').value = '';
    document.querySelector('.conteiner-erxecicio .exercicio input[name="peso"]').value = '';
    campoAdicional.innerHTML = '';
    document.querySelector('.adicionando-background').style.display = 'none';
});

// Sair: apenas fecha o modal
document.querySelector('input[name="finalizar"][value="sair"]').addEventListener('click', () => {
    document.querySelector('.adicionando-background').style.display = 'none';
});

// Carrega os treinos ao abrir a página
carregarExercicios();

// Sair da conta
function sair() {
    localStorage.removeItem('logado');
    window.location.href = 'login.html';
}
