(function() {
    'use strict';

    var toastTimer = null;
    var confirmCallback = null;

    function showToast(message, type) {
        var toast = document.getElementById('toast');
        if (!toast) return;

        type = type || 'info';
        toast.className = 'toast toast-' + type + ' show';
        toast.innerHTML = '<span>' + message + '</span>';

        if (toastTimer) {
            clearTimeout(toastTimer);
        }

        toastTimer = setTimeout(function() {
            toast.classList.remove('show');
        }, 3000);
    }

    function showLoading(text) {
        var overlay = document.getElementById('loadingOverlay');
        if (!overlay) return;

        var textEl = overlay.querySelector('.loading-text');
        if (textEl) {
            textEl.textContent = text || '加载中...';
        }
        overlay.style.display = 'flex';
    }

    function hideLoading() {
        var overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }

    function openModal(modalId) {
        var modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    function closeModal(modalId) {
        var modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    function showConfirm(message, callback) {
        var modal = document.getElementById('confirmModal');
        if (!modal) {
            if (window.confirm(message)) {
                callback && callback();
            }
            return;
        }

        var msgEl = document.getElementById('confirmMessage');
        if (msgEl) {
            msgEl.textContent = message;
        }

        confirmCallback = callback;
        openModal('confirmModal');
    }

    function handleConfirmOk() {
        closeModal('confirmModal');
        if (typeof confirmCallback === 'function') {
            confirmCallback();
            confirmCallback = null;
        }
    }

    document.addEventListener('DOMContentLoaded', function() {
        var confirmOkBtn = document.getElementById('confirmOkBtn');
        if (confirmOkBtn) {
            confirmOkBtn.addEventListener('click', handleConfirmOk);
        }

        var modals = document.querySelectorAll('.modal-overlay');
        modals.forEach(function(modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });

        var closeBtns = document.querySelectorAll('.modal-close');
        closeBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var modal = this.closest('.modal-overlay');
                if (modal) {
                    modal.style.display = 'none';
                }
            });
        });

        var deleteBtns = document.querySelectorAll('.btn-danger[data-id]');
        deleteBtns.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                var id = this.getAttribute('data-id');
                showConfirm('您确定要删除这条记录吗？此操作不可撤销。', function() {
                    showToast('删除成功！', 'success');
                });
            });
        });
    });

    window.showToast = showToast;
    window.showLoading = showLoading;
    window.hideLoading = hideLoading;
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.showConfirm = showConfirm;
})();
