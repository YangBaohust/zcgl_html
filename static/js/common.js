/**
 * 资产管理系统 - 公共 JavaScript 工具
 */

// ============================================
// Toast 提示组件
// ============================================
const Toast = {
    container: null,
    
    init() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.className = 'toast-container';
            document.body.appendChild(this.container);
        }
    },
    
    show(message, type = 'info', title = '', duration = 3000) {
        this.init();
        
        const titles = {
            success: '成功',
            error: '错误',
            warning: '警告',
            info: '提示'
        };
        
        const icons = {
            success: '\f00c',
            error: '\f00d',
            warning: '\f071',
            info: '\f129'
        };
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fa toast-icon">${icons[type]}</i>
            <div class="toast-content">
                <div class="toast-title">${title || titles[type]}</div>
                ${message ? `<div class="toast-message">${message}</div>` : ''}
            </div>
            <i class="fa fa-times toast-close" onclick="this.parentElement.remove()"></i>
        `;
        
        this.container.appendChild(toast);
        
        if (duration > 0) {
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(100%)';
                setTimeout(() => toast.remove(), 300);
            }, duration);
        }
        
        return toast;
    },
    
    success(message, title) {
        return this.show(message, 'success', title);
    },
    
    error(message, title) {
        return this.show(message, 'error', title);
    },
    
    warning(message, title) {
        return this.show(message, 'warning', title);
    },
    
    info(message, title) {
        return this.show(message, 'info', title);
    }
};

// ============================================
// Modal 确认弹窗
// ============================================
const Modal = {
    confirm(options) {
        const { title = '确认', content = '', onOk, onCancel, okText = '确定', cancelText = '取消' } = options;
        
        // 移除已存在的弹窗
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) existingModal.remove();
        
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <div class="modal-title">${title}</div>
                </div>
                <div class="modal-body">${content}</div>
                <div class="modal-footer">
                    <button class="btn btn-default" id="modal-cancel">${cancelText}</button>
                    <button class="btn btn-primary" id="modal-ok">${okText}</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // 显示动画
        setTimeout(() => overlay.classList.add('active'), 10);
        
        // 绑定事件
        overlay.querySelector('#modal-ok').addEventListener('click', () => {
            this.close();
            if (onOk) onOk();
        });
        
        overlay.querySelector('#modal-cancel').addEventListener('click', () => {
            this.close();
            if (onCancel) onCancel();
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.close();
                if (onCancel) onCancel();
            }
        });
        
        return overlay;
    },
    
    close() {
        const overlay = document.querySelector('.modal-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => overlay.remove(), 200);
        }
    }
};

// ============================================
// Loading 加载状态
// ============================================
const Loading = {
    overlay: null,
    
    show(message = '加载中...') {
        if (!this.overlay) {
            this.overlay = document.createElement('div');
            this.overlay.className = 'loading-overlay';
            this.overlay.innerHTML = `
                <div style="text-align: center;">
                    <div class="loading-spinner"></div>
                    <p style="margin-top: 16px; color: #666;">${message}</p>
                </div>
            `;
            document.body.appendChild(this.overlay);
        }
        this.overlay.querySelector('p').textContent = message;
        this.overlay.classList.add('active');
    },
    
    hide() {
        if (this.overlay) {
            this.overlay.classList.remove('active');
        }
    }
};

// ============================================
// 表单验证
// ============================================
const FormValidator = {
    rules: {
        required(value) {
            return value !== undefined && value !== null && value.toString().trim() !== '';
        },
        email(value) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        },
        phone(value) {
            return /^1[3-9]\d{9}$/.test(value);
        },
        ip(value) {
            return /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/.test(value);
        },
        minLength(value, length) {
            return value.length >= length;
        },
        maxLength(value, length) {
            return value.length <= length;
        }
    },
    
    validate(formElement, rules) {
        let isValid = true;
        const errors = {};
        
        // 清除之前的错误状态
        formElement.querySelectorAll('.form-error-msg').forEach(el => el.remove());
        formElement.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        
        for (const [fieldName, fieldRules] of Object.entries(rules)) {
            const field = formElement.querySelector(`[name="${fieldName}"]`);
            if (!field) continue;
            
            const value = field.value;
            let fieldError = null;
            
            for (const rule of fieldRules) {
                const { type, message, param } = rule;
                
                if (type === 'required' && !this.rules.required(value)) {
                    fieldError = message || '此项为必填项';
                    break;
                }
                
                if (value && type === 'email' && !this.rules.email(value)) {
                    fieldError = message || '请输入正确的邮箱格式';
                    break;
                }
                
                if (value && type === 'phone' && !this.rules.phone(value)) {
                    fieldError = message || '请输入正确的手机号';
                    break;
                }
                
                if (value && type === 'ip' && !this.rules.ip(value)) {
                    fieldError = message || '请输入正确的IP地址';
                    break;
                }
                
                if (value && type === 'minLength' && !this.rules.minLength(value, param)) {
                    fieldError = message || `最少需要${param}个字符`;
                    break;
                }
                
                if (value && type === 'maxLength' && !this.rules.maxLength(value, param)) {
                    fieldError = message || `最多允许${param}个字符`;
                    break;
                }
            }
            
            if (fieldError) {
                isValid = false;
                errors[fieldName] = fieldError;
                this.showError(field, fieldError);
            }
        }
        
        return { isValid, errors };
    },
    
    showError(field, message) {
        field.classList.add('error');
        
        // 查找或创建错误提示元素
        let errorEl = field.parentElement.querySelector('.form-error-msg');
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'form-error-msg';
            field.parentElement.appendChild(errorEl);
        }
        errorEl.textContent = message;
    },
    
    clearError(field) {
        field.classList.remove('error');
        const errorEl = field.parentElement.querySelector('.form-error-msg');
        if (errorEl) errorEl.remove();
    }
};

// ============================================
// 表格工具
// ============================================
const TableUtils = {
    // 检查表格是否为空并显示提示
    checkEmpty(tableSelector, message = '暂无数据') {
        const table = document.querySelector(tableSelector);
        if (!table) return;
        
        const tbody = table.querySelector('tbody');
        if (!tbody) return;
        
        const rows = tbody.querySelectorAll('tr');
        
        // 移除已有的空提示
        const existingEmpty = table.parentElement.querySelector('.table-empty');
        if (existingEmpty) existingEmpty.remove();
        
        if (rows.length === 0 || (rows.length === 1 && rows[0].querySelectorAll('td').length === 0)) {
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'table-empty';
            emptyDiv.innerHTML = `
                <div class="table-empty-icon">
                    <i class="fa fa-inbox"></i>
                </div>
                <div class="table-empty-text">${message}</div>
            `;
            table.parentElement.appendChild(emptyDiv);
            table.style.display = 'none';
        } else {
            table.style.display = '';
        }
    },
    
    // 初始化表格行悬停效果
    initHover(tableSelector) {
        const table = document.querySelector(tableSelector);
        if (!table) return;
        
        const tbody = table.querySelector('tbody');
        if (!tbody) return;
        
        tbody.querySelectorAll('tr').forEach(row => {
            row.addEventListener('mouseenter', () => {
                row.style.backgroundColor = '#e6f7ff';
            });
            row.addEventListener('mouseleave', () => {
                row.style.backgroundColor = '';
            });
        });
    }
};

// ============================================
// 工具函数
// ============================================
const Utils = {
    // 格式化日期
    formatDate(date, format = 'yyyy-MM-dd') {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hour = String(d.getHours()).padStart(2, '0');
        const minute = String(d.getMinutes()).padStart(2, '0');
        const second = String(d.getSeconds()).padStart(2, '0');
        
        return format
            .replace('yyyy', year)
            .replace('MM', month)
            .replace('dd', day)
            .replace('HH', hour)
            .replace('mm', minute)
            .replace('ss', second);
    },
    
    // 防抖函数
    debounce(fn, delay = 300) {
        let timer = null;
        return function(...args) {
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    },
    
    // 节流函数
    throttle(fn, interval = 300) {
        let lastTime = 0;
        return function(...args) {
            const now = Date.now();
            if (now - lastTime >= interval) {
                lastTime = now;
                fn.apply(this, args);
            }
        };
    },
    
    // 复制到剪贴板
    copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                Toast.success('已复制到剪贴板');
            });
        } else {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            Toast.success('已复制到剪贴板');
        }
    },
    
    // 导出Excel（模拟）
    exportExcel(data, filename = '导出数据') {
        // 这里可以集成 SheetJS 等库实现真正的 Excel 导出
        Toast.info('导出功能需要后端支持', '提示');
        console.log('导出数据：', data);
    }
};

// ============================================
// 初始化
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // 初始化 Toast 容器
    Toast.init();
    
    // 为所有表单输入添加实时验证清除
    document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                FormValidator.clearError(this);
            }
        });
    });
    
    // 检查所有表格是否为空
    document.querySelectorAll('.table-list').forEach(table => {
        TableUtils.checkEmpty(`#${table.id}` || `.${table.className.split(' ')[0]}`);
    });
    
    console.log('资产管理系统公共脚本已加载');
});

// 导出到全局
window.Toast = Toast;
window.Modal = Modal;
window.Loading = Loading;
window.FormValidator = FormValidator;
window.TableUtils = TableUtils;
window.Utils = Utils;
