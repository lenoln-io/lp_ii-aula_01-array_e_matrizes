// Estado global da aplicação
let currentSlideIndex = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

// Quiz data
const quizData = [
	{
		question:
			"Qual é a complexidade de tempo para acessar um elemento específico em um array?",
		options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
		correct: 0,
		explanation:
			"O acesso a um elemento em um array é O(1) porque podemos calcular diretamente o endereço usando a fórmula: base + (índice × tamanho_tipo).",
	},
	{
		question: "Em Java, qual é o índice do primeiro elemento de um array?",
		options: ["1", "0", "-1", "Depende da declaração"],
		correct: 1,
		explanation:
			"Em Java, os arrays sempre começam no índice 0. Isso é uma convenção que facilita os cálculos de endereçamento na memória.",
	},
	{
		question: "Qual declaração de array está INCORRETA em Java?",
		options: [
			"int[] nums = new int[5];",
			"String[] names = {'Ana', 'Bruno'};",
			"double[] values = {1.5, 2.3, 4.1};",
			"char[] letters = new char[10];",
		],
		correct: 1,
		explanation:
			'A sintaxe correta para inicialização com valores usa chaves: String[] names = {"Ana", "Bruno"}; As aspas simples são para char, não String.',
	},
	{
		question: "Em uma matriz 3x4, quantos elementos existem no total?",
		options: ["7", "12", "34", "43"],
		correct: 1,
		explanation:
			"Uma matriz 3x4 tem 3 linhas e 4 colunas, totalizando 3 × 4 = 12 elementos.",
	},
	{
		question:
			"Qual é a principal vantagem dos arrays sobre outras estruturas de dados?",
		options: [
			"Tamanho dinâmico",
			"Acesso direto por índice",
			"Inserção rápida",
			"Remoção eficiente",
		],
		correct: 1,
		explanation:
			"A principal vantagem dos arrays é o acesso direto por índice em tempo constante O(1), permitindo localizar qualquer elemento instantaneamente.",
	},
];

let currentQuizQuestion = 0;
let quizScore = 0;

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
	initializeSlides();
	generateGradeInputs();
	generateMatrix();
	initializeQuiz();
});

// Gerenciamento de slides
function initializeSlides() {
	showSlide(0);
}

function showSlide(index) {
	slides.forEach((slide, i) => {
		slide.style.display = i === index ? "block" : "none";
		if (i === index) {
			slide.classList.add("slide-enter");
		}
	});

	updateProgress(index);
	updateNavigation(index);
}

function changeSlide(direction) {
	const newIndex = currentSlideIndex + direction;
	if (newIndex >= 0 && newIndex < totalSlides) {
		currentSlideIndex = newIndex;
		showSlide(currentSlideIndex);
	}
}

function updateProgress(index) {
	const progress = ((index + 1) / totalSlides) * 100;
	document.getElementById("progressBar").style.width = `${progress}%`;
	document.getElementById("currentModule").textContent =
		`${index + 1} de ${totalSlides}`;
}

function updateNavigation(index) {
	document.getElementById("prevBtn").disabled = index === 0;
	document.getElementById("nextBtn").disabled = index === totalSlides - 1;
}

// Funções interativas do array introdutório
function highlightIntroCell(cell, index, value) {
	// Reset all cells
	document.querySelectorAll("#introArray .array-cell").forEach((c) => {
		c.classList.remove("bg-sage-600");
		c.classList.add("bg-emerald-custom-500");
	});

	// Highlight selected cell
	cell.classList.remove("bg-emerald-custom-500");
	cell.classList.add("bg-sage-600");

	// Update info
	document.getElementById("introArrayInfo").innerHTML = `
		<strong>Elemento acessado:</strong> ${value} | 
		<strong>Índice:</strong> [${index}] | 
		<strong>Endereço:</strong> 0x${(4096 + index * 4).toString(16).toUpperCase()} |
		<strong>Acesso:</strong> O(1)
	`;
}

// Calculadora de endereços
function calculateAddress() {
	const index = parseInt(document.getElementById("indexInput").value);
	const baseAddress = 0x1000;
	const typeSize = 4; // int = 4 bytes
	const finalAddress = baseAddress + index * typeSize;

	document.getElementById("calcIndex").textContent = index;
	document.getElementById("calcOffset").textContent =
		`${index * typeSize} bytes`;
	document.getElementById("calcResult").textContent =
		`0x${finalAddress.toString(16).toUpperCase()}`;

	// Highlight corresponding cell
	const cells = document.querySelectorAll("#memoryArray .memory-cell");
	cells.forEach((cell, i) => {
		if (i === index) {
			cell.classList.remove("bg-emerald-custom-500");
			cell.classList.add("bg-sage-600");
		} else {
			cell.classList.remove("bg-sage-600");
			cell.classList.add("bg-emerald-custom-500");
		}
	});
}

function highlightMemoryCell(cell, index) {
	document.getElementById("indexInput").value = index;
	calculateAddress();

	const values = [15, 28, 9, 42, 7];
	document.getElementById("memoryInfo").innerHTML = `
		<strong>Elemento:</strong> ${values[index]} | 
		<strong>Cálculo:</strong> 0x1000 + (${index} × 4) = 0x${(4096 + index * 4).toString(16).toUpperCase()}
	`;
}

// Exemplos de código
function runExample(exampleNumber) {
	const visualization = document.getElementById("exampleVisualization");
	const output = document.getElementById("exampleOutput");
	const consoleOutput = document.getElementById("consoleOutput");

	output.classList.remove("hidden");

	switch (exampleNumber) {
		case 1:
			visualization.innerHTML = `
				<div class="text-center">
					<h4 class="font-semibold text-sage-800 mb-4">Array de 5 inteiros (inicializados com 0)</h4>
					<div class="flex justify-center gap-2">
						${Array(5)
							.fill(0)
							.map(
								(_, i) => `
							<div class="w-16 h-16 bg-sage-300 text-sage-800 rounded-lg flex items-center justify-center font-semibold">0</div>
						`,
							)
							.join("")}
					</div>
				</div>
			`;
			consoleOutput.textContent =
				"Array criado com 5 posições, todas inicializadas com 0";
			break;

		case 2:
			visualization.innerHTML = `
				<div class="text-center">
					<h4 class="font-semibold text-sage-800 mb-4">Array de Strings pré-preenchido</h4>
					<div class="flex justify-center gap-2">
						<div class="w-20 h-16 bg-emerald-custom-500 text-white rounded-lg flex items-center justify-center font-semibold text-sm">Ana</div>
						<div class="w-20 h-16 bg-emerald-custom-500 text-white rounded-lg flex items-center justify-center font-semibold text-sm">Bruno</div>
						<div class="w-20 h-16 bg-emerald-custom-500 text-white rounded-lg flex items-center justify-center font-semibold text-sm">Carlos</div>
					</div>
				</div>
			`;
			consoleOutput.textContent =
				'Array criado e preenchido: ["Ana", "Bruno", "Carlos"]';
			break;

		case 3:
			visualization.innerHTML = `
				<div class="text-center">
					<h4 class="font-semibold text-sage-800 mb-4">Array de doubles (declaração separada)</h4>
					<div class="flex justify-center gap-1 flex-wrap max-w-md">
						${Array(10)
							.fill(0)
							.map(
								(_, i) => `
							<div class="w-12 h-12 bg-sage-300 text-sage-800 rounded-lg flex items-center justify-center font-semibold text-xs">0.0</div>
						`,
							)
							.join("")}
					</div>
				</div>
			`;
			consoleOutput.textContent =
				"Array declarado e inicializado separadamente com 10 posições";
			break;
	}
}

// Busca linear
function startLinearSearch() {
	const searchValue = parseInt(document.getElementById("searchValue").value);
	const cells = document.querySelectorAll("#searchArray .search-cell");
	const values = [10, 25, 7, 33, 12];
	let comparisons = 0;
	let found = false;
	let foundIndex = -1;

	// Reset cells
	cells.forEach((cell) => {
		cell.classList.remove(
			"bg-emerald-custom-500",
			"bg-red-500",
			"bg-yellow-500",
		);
		cell.classList.add("bg-sage-300");
	});

	// Animate search
	let currentIndex = 0;
	const searchInterval = setInterval(() => {
		if (currentIndex > 0) {
			cells[currentIndex - 1].classList.remove("bg-yellow-500");
			cells[currentIndex - 1].classList.add("bg-sage-300");
		}

		if (currentIndex < values.length) {
			cells[currentIndex].classList.remove("bg-sage-300");
			cells[currentIndex].classList.add("bg-yellow-500");
			comparisons++;

			document.getElementById("comparisons").textContent = comparisons;

			if (values[currentIndex] === searchValue) {
				found = true;
				foundIndex = currentIndex;
				cells[currentIndex].classList.remove("bg-yellow-500");
				cells[currentIndex].classList.add("bg-emerald-custom-500");
				clearInterval(searchInterval);

				document.getElementById("searchResult").textContent =
					`Elemento ${searchValue} encontrado no índice ${foundIndex}!`;
			}

			currentIndex++;
		} else {
			clearInterval(searchInterval);
			if (!found) {
				document.getElementById("searchResult").textContent =
					`Elemento ${searchValue} não encontrado no array.`;
			}
		}
	}, 800);
}

// Bubble sort
let sortArray = [64, 34, 25, 12, 22];
let sortSwaps = 0;

function startBubbleSort() {
	const cells = document.querySelectorAll("#sortArray .sort-cell");
	const speed = parseInt(document.getElementById("sortSpeed").value);
	sortSwaps = 0;

	document.getElementById("sortStatus").textContent = "Ordenando...";

	let i = 0;
	let j = 0;
	const n = sortArray.length;

	const sortInterval = setInterval(() => {
		// Reset colors
		cells.forEach((cell) => {
			cell.classList.remove("bg-yellow-500", "bg-red-500");
			cell.classList.add("bg-sage-300");
		});

		if (i < n - 1) {
			if (j < n - i - 1) {
				// Highlight comparison
				cells[j].classList.add("bg-yellow-500");
				cells[j + 1].classList.add("bg-yellow-500");

				if (sortArray[j] > sortArray[j + 1]) {
					// Swap
					[sortArray[j], sortArray[j + 1]] = [sortArray[j + 1], sortArray[j]];
					cells[j].textContent = sortArray[j];
					cells[j + 1].textContent = sortArray[j + 1];

					cells[j].classList.add("bg-red-500");
					cells[j + 1].classList.add("bg-red-500");

					sortSwaps++;
					document.getElementById("swaps").textContent = sortSwaps;
				}

				j++;
			} else {
				i++;
				j = 0;
			}
		} else {
			clearInterval(sortInterval);
			cells.forEach((cell) => {
				cell.classList.remove("bg-yellow-500", "bg-red-500", "bg-sage-300");
				cell.classList.add("bg-emerald-custom-500");
			});
			document.getElementById("sortStatus").textContent =
				"Ordenação concluída!";
		}
	}, speed);
}

function resetBubbleSort() {
	sortArray = [64, 34, 25, 12, 22];
	sortSwaps = 0;

	const cells = document.querySelectorAll("#sortArray .sort-cell");
	cells.forEach((cell, index) => {
		cell.textContent = sortArray[index];
		cell.classList.remove(
			"bg-emerald-custom-500",
			"bg-yellow-500",
			"bg-red-500",
		);
		cell.classList.add("bg-sage-300");
	});

	document.getElementById("swaps").textContent = "0";
	document.getElementById("sortStatus").textContent = "Pronto para ordenar";
}

// Matriz
function generateMatrix() {
	const matrixGrid = document.getElementById("matrixGrid");
	matrixGrid.innerHTML = "";

	for (let i = 0; i < 16; i++) {
		const row = Math.floor(i / 4);
		const col = i % 4;
		const cell = document.createElement("div");

		cell.className =
			"matrix-cell w-14 h-14 bg-white border-2 border-sage-300 rounded-lg flex items-center justify-center font-semibold text-sage-800 cursor-pointer interactive-element";
		cell.textContent = "0";
		cell.onclick = () => selectMatrixCell(cell, row, col);

		matrixGrid.appendChild(cell);
	}
}

function selectMatrixCell(cell, row, col) {
	// Reset all cells
	document.querySelectorAll(".matrix-cell").forEach((c) => {
		c.classList.remove("bg-emerald-custom-500", "text-white");
		c.classList.add("bg-white", "text-sage-800");
	});

	// Highlight selected cell
	cell.classList.remove("bg-white", "text-sage-800");
	cell.classList.add("bg-emerald-custom-500", "text-white");

	document.getElementById("matrixInfo").textContent =
		`Célula selecionada: matriz[${row}][${col}] = ${cell.textContent}`;
	document.getElementById("selectedElement").textContent =
		`[${row}][${col}] = ${cell.textContent}`;
}

function highlightDiagonal() {
	const cells = document.querySelectorAll(".matrix-cell");
	cells.forEach((cell, index) => {
		const row = Math.floor(index / 4);
		const col = index % 4;

		if (row === col) {
			cell.classList.remove("bg-white", "text-sage-800");
			cell.classList.add("bg-emerald-custom-500", "text-white");
		} else {
			cell.classList.remove("bg-emerald-custom-500", "text-white");
			cell.classList.add("bg-white", "text-sage-800");
		}
	});

	calculateDiagonalSum();
}

function highlightSecondaryDiagonal() {
	const cells = document.querySelectorAll(".matrix-cell");
	cells.forEach((cell, index) => {
		const row = Math.floor(index / 4);
		const col = index % 4;

		if (row + col === 3) {
			cell.classList.remove("bg-white", "text-sage-800");
			cell.classList.add("bg-sage-500", "text-white");
		} else {
			cell.classList.remove(
				"bg-emerald-custom-500",
				"bg-sage-500",
				"text-white",
			);
			cell.classList.add("bg-white", "text-sage-800");
		}
	});
}

function fillRandomMatrix() {
	const cells = document.querySelectorAll(".matrix-cell");
	cells.forEach((cell) => {
		const randomValue = Math.floor(Math.random() * 100) + 1;
		cell.textContent = randomValue;
		cell.classList.remove("bg-emerald-custom-500", "bg-sage-500", "text-white");
		cell.classList.add("bg-white", "text-sage-800");
	});

	calculateDiagonalSum();
}

function clearMatrix() {
	const cells = document.querySelectorAll(".matrix-cell");
	cells.forEach((cell) => {
		cell.textContent = "0";
		cell.classList.remove("bg-emerald-custom-500", "bg-sage-500", "text-white");
		cell.classList.add("bg-white", "text-sage-800");
	});

	document.getElementById("diagonalSum").textContent = "0";
	document.getElementById("selectedElement").textContent = "Nenhum";
}

function calculateDiagonalSum() {
	const cells = document.querySelectorAll(".matrix-cell");
	let sum = 0;

	cells.forEach((cell, index) => {
		const row = Math.floor(index / 4);
		const col = index % 4;

		if (row === col) {
			sum += parseInt(cell.textContent);
		}
	});

	document.getElementById("diagonalSum").textContent = sum;
}

// Sistema de notas
function generateGradeInputs() {
	const container = document.getElementById("gradeInputs");
	container.innerHTML = "";

	for (let i = 0; i < 8; i++) {
		const input = document.createElement("input");
		input.type = "number";
		input.min = "0";
		input.max = "10";
		input.step = "0.1";
		input.placeholder = `Nota ${i + 1}`;
		input.className =
			"px-3 py-2 border border-sage-300 rounded-lg focus:ring-2 focus:ring-emerald-custom-500 focus:border-transparent";
		input.id = `grade${i}`;

		container.appendChild(input);
	}
}

function calculateGrades() {
	const grades = [];
	let hasEmptyFields = false;

	// Collect grades
	for (let i = 0; i < 8; i++) {
		const value = document.getElementById(`grade${i}`).value;
		if (value === "") {
			hasEmptyFields = true;
			break;
		}
		grades.push(parseFloat(value));
	}

	if (hasEmptyFields) {
		alert("Por favor, preencha todas as notas.");
		return;
	}

	// Calculate statistics
	const sum = grades.reduce((a, b) => a + b, 0);
	const average = sum / grades.length;
	const max = Math.max(...grades);
	const min = Math.min(...grades);
	const aboveAverage = grades.filter((grade) => grade > average).length;

	// Display results
	const resultsContainer = document.getElementById("gradeResults");
	resultsContainer.innerHTML = `
		<div class="grid grid-cols-2 gap-4">
			<div class="bg-emerald-custom-50 rounded-lg p-4 text-center">
				<div class="text-2xl font-bold text-emerald-custom-600">${average.toFixed(2)}</div>
				<div class="text-emerald-custom-700">Média da Turma</div>
			</div>
			<div class="bg-sage-50 rounded-lg p-4 text-center">
				<div class="text-2xl font-bold text-sage-600">${aboveAverage}</div>
				<div class="text-sage-700">Acima da Média</div>
			</div>
			<div class="bg-emerald-custom-50 rounded-lg p-4 text-center">
				<div class="text-2xl font-bold text-emerald-custom-600">${max}</div>
				<div class="text-emerald-custom-700">Maior Nota</div>
			</div>
			<div class="bg-sage-50 rounded-lg p-4 text-center">
				<div class="text-2xl font-bold text-sage-600">${min}</div>
				<div class="text-sage-700">Menor Nota</div>
			</div>
		</div>
	`;

	// Show visualization
	const visualization = document.getElementById("gradeVisualization");
	const gradeArray = document.getElementById("gradeArray");

	gradeArray.innerHTML = grades
		.map(
			(grade) => `
		<div class="w-12 h-12 ${grade >= average ? "bg-emerald-custom-500" : "bg-sage-400"} text-white rounded-lg flex items-center justify-center font-semibold text-sm">
			${grade}
		</div>
	`,
		)
		.join("");

	visualization.classList.remove("hidden");
}

// Quiz
function initializeQuiz() {
	showQuizQuestion(0);
}

function showQuizQuestion(index) {
	const container = document.getElementById("quizContainer");
	const question = quizData[index];

	container.innerHTML = `
		<div class="mb-6">
			<h3 class="text-xl font-semibold text-sage-800 mb-4">
				${question.question}
			</h3>
			<div class="space-y-3">
				${question.options
					.map(
						(option, i) => `
					<button onclick="selectQuizAnswer(${i})" 
							class="quiz-option w-full text-left p-4 border border-sage-300 rounded-lg hover:bg-sage-50 transition-colors">
						${String.fromCharCode(65 + i)}. ${option}
					</button>
				`,
					)
					.join("")}
			</div>
		</div>
		<div id="quizFeedback" class="hidden bg-sage-50 rounded-lg p-4 mb-4"></div>
	`;

	document.getElementById("currentQuestion").textContent = index + 1;
	document.getElementById("totalQuestions").textContent = quizData.length;

	const progress = ((index + 1) / quizData.length) * 100;
	document.getElementById("quizProgress").style.width = progress + "%";
}

function selectQuizAnswer(selectedIndex) {
	const question = quizData[currentQuizQuestion];
	const options = document.querySelectorAll(".quiz-option");
	const feedback = document.getElementById("quizFeedback");

	// Disable all options
	options.forEach((option) => (option.disabled = true));

	// Show correct/incorrect
	options.forEach((option, index) => {
		if (index === question.correct) {
			option.classList.add(
				"bg-emerald-custom-100",
				"border-emerald-custom-500",
			);
		} else if (index === selectedIndex && selectedIndex !== question.correct) {
			option.classList.add("bg-red-100", "border-red-500");
		}
	});

	// Update score
	if (selectedIndex === question.correct) {
		quizScore += 20;
		document.getElementById("quizScore").textContent = quizScore;
	}

	// Show explanation
	feedback.innerHTML = `
		<div class="font-semibold ${selectedIndex === question.correct ? "text-emerald-custom-700" : "text-red-700"} mb-2">
			${selectedIndex === question.correct ? "✅ Correto!" : "❌ Incorreto"}
		</div>
		<div class="text-sage-700">${question.explanation}</div>
	`;
	feedback.classList.remove("hidden");

	// Next question button
	setTimeout(() => {
		if (currentQuizQuestion < quizData.length - 1) {
			const nextButton = document.createElement("button");
			nextButton.textContent = "Próxima Questão";
			nextButton.className =
				"mt-4 bg-emerald-custom-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-custom-600 transition-colors";
			nextButton.onclick = () => {
				currentQuizQuestion++;
				showQuizQuestion(currentQuizQuestion);
			};
			feedback.appendChild(nextButton);
		} else {
			// Quiz finished
			const finishButton = document.createElement("button");
			finishButton.textContent = "Ver Resultado Final";
			finishButton.className =
				"mt-4 bg-emerald-custom-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-custom-600 transition-colors";
			finishButton.onclick = showQuizResults;
			feedback.appendChild(finishButton);
		}
	}, 1500);
}

function showQuizResults() {
	const container = document.getElementById("quizContainer");
	const percentage = (quizScore / 100) * 100;

	let message = "";
	let color = "";

	if (percentage >= 80) {
		message = "Excelente! Você domina o conteúdo!";
		color = "emerald-custom";
	} else if (percentage >= 60) {
		message = "Bom trabalho! Continue praticando.";
		color = "sage";
	} else {
		message = "Continue estudando. Você vai conseguir!";
		color = "sage";
	}

	container.innerHTML = `
		<div class="text-center">
			<div class="text-6xl mb-4">🎉</div>
			<h3 class="text-2xl font-semibold text-sage-800 mb-4">Quiz Concluído!</h3>
			<div class="text-4xl font-bold text-${color}-600 mb-2">${quizScore}/100</div>
			<div class="text-lg text-sage-700 mb-6">${message}</div>
			<button onclick="restartQuiz()" class="bg-emerald-custom-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-custom-600 transition-colors">
				Refazer Quiz
			</button>
		</div>
	`;
}

function restartQuiz() {
	currentQuizQuestion = 0;
	quizScore = 0;
	document.getElementById("quizScore").textContent = "0";
	showQuizQuestion(0);
}

// Exercícios - Modal e Códigos
const exerciseCodes = {
	1.1: {
		title: "Exercício 1.1 - Array em Ordem Inversa",
		code: `import java.util.Scanner;

public class OrdemInversa {
public static void main(String[] args) {
Scanner scanner = new Scanner(System.in);
int[] numeros = new int[8];

// Preenchimento do array
System.out.println("Digite 8 números inteiros:");
for (int i = 0; i < numeros.length; i++) {
	System.out.print("Número " + (i + 1) + ": ");
	numeros[i] = scanner.nextInt();
}

// Exibição em ordem inversa
System.out.println("\\nNúmeros em ordem inversa:");
for (int i = numeros.length - 1; i >= 0; i--) {
	System.out.print(numeros[i] + " ");
}

scanner.close();
}
}`,
		explanation:
			"Este programa demonstra como percorrer um array em ordem inversa usando um loop for decrescente.",
	},
	1.2: {
		title: "Exercício 1.2 - Análise Estatística",
		code: `import java.util.Scanner;

public class AnaliseEstatistica {
public static void main(String[] args) {
Scanner scanner = new Scanner(System.in);
double[] numeros = new double[12];
double soma = 0;

// Leitura dos números
System.out.println("Digite 12 números decimais:");
for (int i = 0; i < numeros.length; i++) {
	System.out.print("Número " + (i + 1) + ": ");
	numeros[i] = scanner.nextDouble();
	soma += numeros[i];
}

// Cálculo da média
double media = soma / numeros.length;
System.out.printf("\\nMédia aritmética: %.2f\\n", media);

// Contagem acima e abaixo da média
int acimaDaMedia = 0, abaixoDaMedia = 0;
for (double numero : numeros) {
	if (numero > media) {
		acimaDaMedia++;
	} else if (numero < media) {
		abaixoDaMedia++;
	}
}

System.out.println("Números acima da média: " + acimaDaMedia);
System.out.println("Números abaixo da média: " + abaixoDaMedia);

// Exibição dos números acima da média
System.out.println("\\nNúmeros acima da média:");
for (double numero : numeros) {
	if (numero > media) {
		System.out.printf("%.2f ", numero);
	}
}

scanner.close();
}
}`,
		explanation:
			"Este programa calcula estatísticas básicas e demonstra o uso de enhanced for loop (for-each).",
	},
	1.3: {
		title: "Exercício 1.3 - Análise Completa com Ordenação",
		code: `import java.util.Random;

public class AnaliseCompleta {
public static void main(String[] args) {
int[] numeros = new int[15];
Random random = new Random();

// Preenchimento com números aleatórios
System.out.println("Array original:");
for (int i = 0; i < numeros.length; i++) {
	numeros[i] = random.nextInt(100) + 1; // 1 a 100
	System.out.print(numeros[i] + " ");
}

// Encontrar maior e menor
int maior = numeros[0], menor = numeros[0];
int pares = 0, impares = 0;

for (int numero : numeros) {
	if (numero > maior) maior = numero;
	if (numero < menor) menor = numero;
	
	if (numero % 2 == 0) {
		pares++;
	} else {
		impares++;
	}
}

// Cálculo da amplitude
int amplitude = maior - menor;

System.out.println("\\n\\n=== ANÁLISE ESTATÍSTICA ===");
System.out.println("Maior valor: " + maior);
System.out.println("Menor valor: " + menor);
System.out.println("Amplitude: " + amplitude);
System.out.println("Números pares: " + pares);
System.out.println("Números ímpares: " + impares);

// Ordenação usando Bubble Sort
bubbleSort(numeros);

System.out.println("\\nArray ordenado:");
for (int numero : numeros) {
	System.out.print(numero + " ");
}
}

public static void bubbleSort(int[] array) {
int n = array.length;
for (int i = 0; i < n - 1; i++) {
	for (int j = 0; j < n - i - 1; j++) {
		if (array[j] > array[j + 1]) {
			// Troca
			int temp = array[j];
			array[j] = array[j + 1];
			array[j + 1] = temp;
		}
	}
}
}
}`,
		explanation:
			"Este programa demonstra análise completa de arrays, incluindo estatísticas e algoritmo de ordenação Bubble Sort.",
	},
	2.1: {
		title: "Exercício 2.1 - Matriz 3x3 Básica",
		code: `import java.util.Scanner;

public class Matriz3x3 {
public static void main(String[] args) {
Scanner scanner = new Scanner(System.in);
int[][] matriz = new int[3][3];
int soma = 0;

// Preenchimento da matriz
System.out.println("Digite os valores para a matriz 3x3:");
for (int i = 0; i < 3; i++) {
	for (int j = 0; j < 3; j++) {
		System.out.print("Elemento [" + i + "][" + j + "]: ");
		matriz[i][j] = scanner.nextInt();
		soma += matriz[i][j];
	}
}

// Exibição da matriz formatada
System.out.println("\\nMatriz inserida:");
for (int i = 0; i < 3; i++) {
	for (int j = 0; j < 3; j++) {
		System.out.printf("%4d ", matriz[i][j]);
	}
	System.out.println();
}

System.out.println("\\nSoma de todos os elementos: " + soma);

scanner.close();
}
}`,
		explanation:
			"Este programa demonstra operações básicas com matrizes: preenchimento, exibição formatada e soma de elementos.",
	},
	2.2: {
		title: "Exercício 2.2 - Matriz 4x4 Avançada",
		code: `import java.util.Random;

public class Matriz4x4Avancada {
public static void main(String[] args) {
int[][] matriz = new int[4][4];
Random random = new Random();

// Preenchimento com números aleatórios
System.out.println("Matriz 4x4 gerada aleatoriamente:");
for (int i = 0; i < 4; i++) {
	for (int j = 0; j < 4; j++) {
		matriz[i][j] = random.nextInt(50) + 1; // 1 a 50
		System.out.printf("%4d ", matriz[i][j]);
	}
	System.out.println();
}

// Soma da diagonal principal
int somaDiagonalPrincipal = 0;
for (int i = 0; i < 4; i++) {
	somaDiagonalPrincipal += matriz[i][i];
}

// Soma da diagonal secundária
int somaDiagonalSecundaria = 0;
for (int i = 0; i < 4; i++) {
	somaDiagonalSecundaria += matriz[i][3 - i];
}

System.out.println("\\n=== ANÁLISE DAS DIAGONAIS ===");
System.out.println("Soma diagonal principal: " + somaDiagonalPrincipal);
System.out.println("Soma diagonal secundária: " + somaDiagonalSecundaria);

// Maior elemento de cada linha
System.out.println("\\n=== MAIOR ELEMENTO DE CADA LINHA ===");
for (int i = 0; i < 4; i++) {
	int maiorLinha = matriz[i][0];
	for (int j = 1; j < 4; j++) {
		if (matriz[i][j] > maiorLinha) {
			maiorLinha = matriz[i][j];
		}
	}
	System.out.println("Linha " + (i + 1) + ": " + maiorLinha);
}

// Média de cada coluna
System.out.println("\\n=== MÉDIA DE CADA COLUNA ===");
for (int j = 0; j < 4; j++) {
	double somaColuna = 0;
	for (int i = 0; i < 4; i++) {
		somaColuna += matriz[i][j];
	}
	double mediaColuna = somaColuna / 4;
	System.out.printf("Coluna %d: %.2f\\n", (j + 1), mediaColuna);
}
}
}`,
		explanation:
			"Este programa demonstra operações avançadas com matrizes: análise de diagonais, máximos por linha e médias por coluna.",
	},
};

function showExerciseCode(exerciseId) {
	const exercise = exerciseCodes[exerciseId];
	const modal = document.getElementById("exerciseModal");
	const title = document.getElementById("modalTitle");
	const content = document.getElementById("modalContent");

	title.textContent = exercise.title;
	content.innerHTML = `
		<div class="bg-sage-50 rounded-lg p-4 mb-4">
			<h4 class="font-semibold text-sage-800 mb-2">💡 Explicação:</h4>
			<p class="text-sage-700">${exercise.explanation}</p>
		</div>
		<div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
			<pre class="text-green-400 font-mono text-sm"><code>${exercise.code}</code></pre>
		</div>
		<div class="mt-4 bg-emerald-custom-50 rounded-lg p-4">
			<h4 class="font-semibold text-emerald-custom-800 mb-2">🚀 Dicas para Implementação:</h4>
			<ul class="text-emerald-custom-700 text-sm space-y-1">
				<li>• Compile com: <code class="bg-emerald-custom-100 px-2 py-1 rounded">javac NomeDoArquivo.java</code></li>
				<li>• Execute com: <code class="bg-emerald-custom-100 px-2 py-1 rounded">java NomeDoArquivo</code></li>
				<li>• Teste com diferentes valores para verificar o funcionamento</li>
				<li>• Modifique o código para experimentar variações</li>
			</ul>
		</div>
	`;

	modal.classList.remove("hidden");
}

function closeExerciseModal() {
	document.getElementById("exerciseModal").classList.add("hidden");
}

// Fechar modal clicando fora
document
	.getElementById("exerciseModal")
	.addEventListener("click", function (e) {
		if (e.target === this) {
			closeExerciseModal();
		}
	});

// Navegação por teclado
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowLeft") changeSlide(-1);
	if (e.key === "ArrowRight") changeSlide(1);
	if (e.key === "Escape") closeExerciseModal();
});
