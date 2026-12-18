const artDialog = document.querySelector('.art-dialog');
document.querySelectorAll('.image-view').forEach(button => {
  button.addEventListener('click', () => {
    artDialog.querySelector('img').src = button.dataset.image;
    artDialog.showModal();
  });
});
artDialog?.querySelector('.close-art').addEventListener('click', () => artDialog.close());
artDialog?.addEventListener('click', event => {
  if (event.target === artDialog) artDialog.close();
});
