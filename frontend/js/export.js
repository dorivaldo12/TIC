async function exportData(format = 'csv') {
    if (!currentUser) {
        showNotification('Faça login para exportar dados!', 'error');
        return;
    }
    
    try {
        window.open(`${API_URL}/export/export_data.php?user_id=${currentUser.id}&format=${format}`, '_blank');
        showNotification('Download iniciado!', 'success');
    } catch (error) {
        showNotification('Erro ao exportar dados', 'error');
    }
}