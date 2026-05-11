import { onMounted } from 'vue'

export function useReveal() {
  onMounted(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      {
        threshold: 0.12,
      },
    )

    elements.forEach(element => {
      observer.observe(element)
    })
  })
}