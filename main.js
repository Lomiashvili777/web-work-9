const btn = document.getElementById('updateCardBtn')
const card = document.querySelector('.card-calculator')

const getRandomNum = (min, max) => {
    return Math.floor(Math.random() * (max - 1 + 1)) + 1
}



if (btn && card) {
    const title = card.querySelector('h3')
    const description = card.querySelector('p')

    btn.textContent = "Generate and Calculate"

    btn.addEventListener('click', () => {
        const num1 = getRandomNum(1, 20)
        const num2 = getRandomNum(1, 20)
        const sum = num1 + num2

        title.textContent = `Calculatio Result:`
        description.textContent = `${num1} + ${num2} = ${sum}`
        card.classList.remove('updated-card')

        setTimeout(() => {
            card.classList.add('updated-card')
        }, 10)
    })
} else {
    console.error("Error: Element not foud.")
}

// პროსტა გავერთე :>