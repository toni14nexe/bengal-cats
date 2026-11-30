export default defineAppConfig({
  ui: {
    colors: {
      primary: 'gold',
      secondary: 'amber',
      neutral: 'stone'
    },
    button: {
      slots: {
        base: 'cursor-pointer rounded-full disabled:cursor-not-allowed aria-disabled:cursor-not-allowed'
      }
    }
  }
})
