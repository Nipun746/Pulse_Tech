document.addEventListener('DOMContentLoaded', function() {
    
    const scrapeButton = document.getElementById('scrapeBtn');
    const scrapeBtnText = scrapeButton.querySelector('.btn-text');
    const scrapeBtnLoader = scrapeButton.querySelector('.btn-loader');
    const articleUrlInput = document.getElementById('articleUrl');
    const scrapeResult = document.getElementById('scrapeResult');

    scrapeButton.addEventListener('click', function() {
        const url = articleUrlInput.value;
        
        if (!url) {
            showMessage('Please enter a URL.', 'error');
            return;
        }

        scrapeButton.disabled = true;
        scrapeBtnText.style.display = 'none';
        scrapeBtnLoader.style.display = 'inline';
        showMessage('Scraping in progress, please wait...', 'loading');

        fetch('http://127.0.0.1:5000/scrape', { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: url })
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                showMessage(`Success: ${data.message}. Reloading page...`, 'success');
                
                setTimeout(() => {
                    location.reload(); 
                }, 2000);
            } else {
                
                showMessage(`Error: ${data.message}`, 'error');
                resetButton();
            }
        })
        .catch(error => {
            console.error('Fetch Error:', error);
            showMessage('Error: Could not connect to the scraper service. Is the Python server running?', 'error');
            resetButton();
        });
    });

    function showMessage(message, type) {
        scrapeResult.textContent = message;
        scrapeResult.className = 'result-message'; 
        scrapeResult.classList.add(type);
    }

    function resetButton() {
        scrapeButton.disabled = false;
        scrapeBtnText.style.display = 'inline';
        scrapeBtnLoader.style.display = 'none';
    }

    window.deleteArticle = function(articleId) {
        if (!confirm('Are you sure you want to delete this article? This cannot be undone.')) {
            return;
        }

        fetch(`http://127.0.0.1:5000/article/${articleId}`, {
            method: 'DELETE',
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                const row = document.querySelector(`tr[data-article-id="${articleId}"]`);
                if (row) {
                    row.remove();
                }
                alert(data.message);
                location.reload(); 
            } else {
                alert(`Error: ${data.message}`);
            }
        })
        .catch(error => {
            console.error('Delete Error:', error);
            alert('Error: Could not connect to the server to delete the article.');
        });
    }
});