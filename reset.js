module.exports = {
  run: [
    {
      method: "fs.rm",
      params: {
        path: "app"
      }
    },
    {
      method: "notify",
      params: {
        html: "Reset complete. Run Install to set up again."
      }
    }
  ]
}
