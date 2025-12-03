// View Navigation (Legacy nav buttons - kept for backwards compatibility)
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const viewName = btn.dataset.view;

        // Update active nav button
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show corresponding view
        document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
        document.getElementById(`${viewName}-view`).classList.add('active');
    });
});

// Sidebar Navigation
document.querySelectorAll('.journey-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const viewName = link.dataset.view;

        // Update active link
        document.querySelectorAll('.journey-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        // Show corresponding view
        document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }
    });
});

// Journey Group Toggle (Collapsible Sidebar Groups)
document.querySelectorAll('.journey-header').forEach(header => {
    header.addEventListener('click', () => {
        const journeyGroup = header.parentElement;
        const isActive = journeyGroup.classList.contains('active');

        // Close other groups (optional - remove for allow multiple open)
        // document.querySelectorAll('.journey-group').forEach(g => g.classList.remove('active'));

        // Toggle current group
        if (isActive) {
            journeyGroup.classList.remove('active');
        } else {
            journeyGroup.classList.add('active');
        }
    });
});

// Modal Management
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    }
}

// Close modal when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Escape key to close modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            closeModal(modal.id);
        });
    }
});

// Material Data (for demo purposes)
const materials = {
    1: {
        name: 'PEX Pipe 16mm x 100m',
        supplier: 'Kemp & Lauridsen',
        listPrice: 1518,
        rebatePercent: 18,
        costPrice: 1245,
        sku: 'PEX-16-100'
    },
    2: {
        name: 'Copper Pipe 22mm x 5m',
        supplier: 'AC Nielsen',
        listPrice: 389,
        rebatePercent: 12,
        costPrice: 342,
        sku: 'CU-22-5'
    },
    3: {
        name: 'Radiator Valve 1/2" Angled',
        supplier: 'VVS Engros',
        listPrice: 183,
        rebatePercent: 15,
        costPrice: 156,
        sku: 'RAD-VALVE-12A'
    },
    4: {
        name: 'Brass Elbow 15mm 90°',
        supplier: 'Kemp & Lauridsen',
        listPrice: 28.66,
        rebatePercent: 18,
        costPrice: 23.50,
        sku: 'BR-ELB-15-90'
    },
    5: {
        name: 'Insulation Pipe 22mm x 2m',
        supplier: 'AC Nielsen',
        listPrice: 52.05,
        rebatePercent: 12,
        costPrice: 45.80,
        sku: 'INS-22-2'
    }
};

// Show Rebate Breakdown
function showRebateBreakdown(materialId) {
    const material = materials[materialId];
    if (!material) return;

    const rebateAmount = material.listPrice - material.costPrice;

    // Update modal content
    document.getElementById('rebate-material-name').textContent = material.name;

    // Update calculation rows
    const modalBody = document.querySelector('#rebate-modal .modal-body');
    modalBody.querySelector('.calc-row.total .value').textContent = `DKK ${material.listPrice.toFixed(2)}`;
    modalBody.querySelector('.calc-row.discount .value').textContent = `- DKK ${rebateAmount.toFixed(2)}`;
    modalBody.querySelector('.calc-row.final .value').textContent = `DKK ${material.costPrice.toFixed(2)}`;

    openModal('rebate-modal');
}

// Show Supplier Comparison
function showSupplierComparison(materialId) {
    const material = materials[materialId];
    if (!material) return;

    // Update modal header
    document.getElementById('comparison-material-name').textContent = material.name;

    openModal('comparison-modal');
}

// Refresh Single Price
function refreshPrice(materialId) {
    const row = document.querySelector(`.material-row:nth-child(${materialId})`);
    if (!row) return;

    // Show loading state
    const refreshBtn = row.querySelector('button[onclick*="refreshPrice"]');
    const originalContent = refreshBtn.innerHTML;
    refreshBtn.innerHTML = '<span>⏳</span>';
    refreshBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Update the freshness indicator
        const indicator = row.querySelector('.confidence-indicator');
        indicator.className = 'confidence-indicator fresh';
        indicator.querySelector('.indicator-text').textContent = 'Updated just now';
        indicator.querySelector('.indicator-dot').style.background = '#10B981';

        // Remove any background color
        row.dataset.freshness = 'fresh';
        row.style.background = '';

        // Restore button
        refreshBtn.innerHTML = originalContent;
        refreshBtn.disabled = false;

        // Show success toast
        showToast('Price updated successfully', 'success');
    }, 1500);
}

// Refresh All Prices
document.getElementById('refresh-all-btn').addEventListener('click', () => {
    openModal('refresh-modal');
});

// Select Refresh Option
function selectRefreshOption(option) {
    document.querySelectorAll('.option-card input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    document.getElementById(`refresh-${option}`).checked = true;
}

// Start Price Refresh
function startPriceRefresh() {
    closeModal('refresh-modal');

    // Show loading toast
    showToast('Refreshing prices...', 'info', 3000);

    // Simulate refresh process
    setTimeout(() => {
        // Show price change results
        openModal('price-change-modal');

        // Update status summary
        updateStatusSummary();
    }, 3000);
}

// Update Status Summary
function updateStatusSummary() {
    const freshCard = document.querySelector('.status-card.status-fresh .status-number');
    const agingCard = document.querySelector('.status-card.status-aging .status-number');
    const staleCard = document.querySelector('.status-card.status-stale .status-number');

    // Animate number changes
    animateNumber(freshCard, 124, 162);
    animateNumber(agingCard, 38, 12);
    animateNumber(staleCard, 12, 0);
}

// Animate Number Change
function animateNumber(element, start, end) {
    const duration = 1000;
    const startTime = performance.now();
    const difference = end - start;

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const current = Math.floor(start + (difference * progress));
        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Toast Notification System
function showToast(message, type = 'info', duration = 2000) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    // Add styles
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        padding: '1rem 1.5rem',
        background: type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#FF6B35',
        color: 'white',
        borderRadius: '8px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
        zIndex: '10000',
        fontWeight: '500',
        animation: 'slideIn 0.3s ease-out'
    });

    document.body.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Search Functionality
const searchInput = document.getElementById('search-input');
let searchTimeout;

searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const searchTerm = e.target.value.toLowerCase();

    searchTimeout = setTimeout(() => {
        const rows = document.querySelectorAll('.material-row');

        rows.forEach(row => {
            const materialName = row.querySelector('.material-name').textContent.toLowerCase();
            const materialCode = row.querySelector('.material-code').textContent.toLowerCase();
            const supplierName = row.querySelector('.supplier-name').textContent.toLowerCase();

            const matches = materialName.includes(searchTerm) ||
                          materialCode.includes(searchTerm) ||
                          supplierName.includes(searchTerm);

            row.style.display = matches ? '' : 'none';
        });

        // Show no results message
        const visibleRows = Array.from(rows).filter(row => row.style.display !== 'none');

        let noResultsMsg = document.querySelector('.no-results-message');
        if (visibleRows.length === 0 && searchTerm) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results-message';
                noResultsMsg.style.cssText = 'padding: 2rem; text-align: center; color: #6B7280;';
                noResultsMsg.textContent = 'No materials found matching your search.';
                document.querySelector('.materials-table table tbody').appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }, 300); // Debounce search
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }

    // Ctrl/Cmd + R to refresh prices
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        document.getElementById('refresh-all-btn').click();
    }
});

// Hover effects for confidence indicators
document.querySelectorAll('.confidence-indicator').forEach(indicator => {
    indicator.addEventListener('mouseenter', function() {
        // Show detailed tooltip
        const tooltip = document.createElement('div');
        tooltip.className = 'confidence-tooltip';
        tooltip.innerHTML = `
            <div style="background: rgba(0,0,0,0.9); color: white; padding: 0.75rem; border-radius: 6px; font-size: 0.85rem; position: absolute; z-index: 1000; white-space: nowrap; margin-top: 0.5rem;">
                <strong>Data Source:</strong> DataHub<br>
                <strong>Update Frequency:</strong> Daily<br>
                <strong>Reliability:</strong> ${this.querySelector('.indicator-badge').textContent}
            </div>
        `;
        this.style.position = 'relative';
        this.appendChild(tooltip);
    });

    indicator.addEventListener('mouseleave', function() {
        const tooltip = this.querySelector('.confidence-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });
});

// Initialize tooltips for action buttons
document.querySelectorAll('.btn-icon').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        const title = this.getAttribute('title');
        if (title) {
            const tooltip = document.createElement('div');
            tooltip.className = 'btn-tooltip';
            tooltip.textContent = title;
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0,0,0,0.9);
                color: white;
                padding: 0.5rem 0.75rem;
                border-radius: 4px;
                font-size: 0.8rem;
                white-space: nowrap;
                z-index: 1000;
                margin-top: 2.5rem;
                pointer-events: none;
            `;
            this.style.position = 'relative';
            this.appendChild(tooltip);
        }
    });

    btn.addEventListener('mouseleave', function() {
        const tooltip = this.querySelector('.btn-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });
});

// Log initialization
console.log('EG STC CalWin Mockup initialized');
console.log('Keyboard shortcuts:');
console.log('- Ctrl/Cmd + K: Focus search');
console.log('- Ctrl/Cmd + R: Refresh prices');
console.log('- Escape: Close modals');

// Welcome message (can be removed in production)
setTimeout(() => {
    showToast('Welcome to EG STC CalWin - Trust-First Pricing System', 'info', 3000);
}, 500);

// ============================================
// UNITS & ASSEMBLIES FUNCTIONALITY
// ============================================

// Sample Units Data (for demo purposes)
const unitsData = {
    1: {
        name: 'Toilet Installation - Complete',
        category: 'Bathroom',
        tier: 'standard',
        totalCost: 4245,
        materials: 2895,
        labor: 1350,
        components: [
            { name: 'Wall-mounted toilet bowl', price: 1850, supplier: 'Kemp & Lauridsen' },
            { name: 'Concealed cistern frame', price: 685, supplier: 'AC Nielsen' },
            { name: 'Flush plate (chrome)', price: 245, supplier: 'VVS Engros' },
            { name: 'Connection kit', price: 115, supplier: 'Kemp & Lauridsen' }
        ],
        laborTasks: [
            { task: 'Remove old toilet', akkord: 0.8, price: 360 },
            { task: 'Install frame and cistern', akkord: 1.5, price: 675 },
            { task: 'Mount bowl and connect', akkord: 0.7, price: 315 }
        ],
        freshness: 'fresh',
        lastUpdated: 'Updated 2 days ago'
    },
    2: {
        name: 'Toilet Installation - Lean',
        category: 'Bathroom',
        tier: 'lean',
        totalCost: 3120,
        materials: 2050,
        labor: 1070,
        components: [
            { name: 'Floor-standing toilet', price: 1250, supplier: 'AC Nielsen' },
            { name: 'Basic cistern', price: 485, supplier: 'VVS Engros' },
            { name: 'Standard flush plate', price: 165, supplier: 'AC Nielsen' },
            { name: 'Connection kit', price: 150, supplier: 'Kemp & Lauridsen' }
        ],
        laborTasks: [
            { task: 'Remove old toilet', akkord: 0.8, price: 360 },
            { task: 'Install basic unit', akkord: 1.0, price: 450 },
            { task: 'Connect and test', akkord: 0.6, price: 260 }
        ],
        freshness: 'fresh',
        lastUpdated: 'Updated 3 days ago'
    }
};

// View Unit Details Modal
function viewUnitDetails(unitId) {
    const unit = unitsData[unitId];
    if (!unit) return;

    // Create modal dynamically
    let modal = document.getElementById('unit-details-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'unit-details-modal';
        modal.className = 'modal';
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="modal-content" style="max-width: 800px;">
            <div class="modal-header">
                <h2>${unit.name}</h2>
                <button class="modal-close" onclick="closeModal('unit-details-modal')">&times;</button>
            </div>
            <div class="modal-body">
                <div style="display: grid; gap: 2rem;">
                    <!-- Pricing Summary -->
                    <div class="pricing-summary" style="background: var(--background-gray); padding: 1.5rem; border-radius: 8px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                            <h3 style="margin: 0;">Total Cost</h3>
                            <div style="font-size: 2rem; font-weight: 700; color: var(--primary-orange);">
                                DKK ${unit.totalCost.toLocaleString()}
                            </div>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div style="padding: 1rem; background: white; border-radius: 6px;">
                                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">Materials</div>
                                <div style="font-size: 1.5rem; font-weight: 600;">DKK ${unit.materials.toLocaleString()}</div>
                            </div>
                            <div style="padding: 1rem; background: white; border-radius: 6px;">
                                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">Labor</div>
                                <div style="font-size: 1.5rem; font-weight: 600;">DKK ${unit.labor.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Components List -->
                    <div>
                        <h3 style="margin-bottom: 1rem;">Components (${unit.components.length})</h3>
                        <div style="display: grid; gap: 0.75rem;">
                            ${unit.components.map(comp => `
                                <div style="display: flex; justify-content: space-between; padding: 1rem; background: var(--background-gray); border-radius: 6px;">
                                    <div>
                                        <div style="font-weight: 500;">${comp.name}</div>
                                        <div style="font-size: 0.85rem; color: var(--text-secondary);">${comp.supplier}</div>
                                    </div>
                                    <div style="font-weight: 600; color: var(--primary-orange);">
                                        DKK ${comp.price.toLocaleString()}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Labor Tasks -->
                    <div>
                        <h3 style="margin-bottom: 1rem;">Labor Tasks</h3>
                        <div style="display: grid; gap: 0.75rem;">
                            ${unit.laborTasks.map(task => `
                                <div style="display: flex; justify-content: space-between; padding: 1rem; background: var(--background-gray); border-radius: 6px;">
                                    <div>
                                        <div style="font-weight: 500;">${task.task}</div>
                                        <div style="font-size: 0.85rem; color: var(--text-secondary);">${task.akkord} Akkord hours</div>
                                    </div>
                                    <div style="font-weight: 600; color: var(--primary-orange);">
                                        DKK ${task.price.toLocaleString()}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Freshness Indicator -->
                    <div style="padding: 1rem; background: #D1FAE5; border-left: 4px solid #10B981; border-radius: 6px;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="color: #10B981; font-size: 1.2rem;">✓</span>
                            <span style="font-weight: 500; color: #065F46;">${unit.lastUpdated}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="closeModal('unit-details-modal')">Close</button>
                <button class="btn-primary" onclick="addUnitToEstimate(${unitId})">
                    Add to Estimate
                </button>
            </div>
        </div>
    `;

    openModal('unit-details-modal');
}

// Add Unit to Estimate
function addUnitToEstimate(unitId) {
    const unit = unitsData[unitId];
    if (!unit) return;

    closeModal('unit-details-modal');
    showToast(`"${unit.name}" added to estimate`, 'success');
}

// Units Search Functionality
const unitsSearchInput = document.getElementById('units-search-input');
if (unitsSearchInput) {
    let unitsSearchTimeout;

    unitsSearchInput.addEventListener('input', (e) => {
        clearTimeout(unitsSearchTimeout);
        const searchTerm = e.target.value.toLowerCase();

        unitsSearchTimeout = setTimeout(() => {
            const unitCards = document.querySelectorAll('.unit-card');

            unitCards.forEach(card => {
                const unitName = card.querySelector('.unit-title')?.textContent.toLowerCase() || '';
                const unitCategory = card.querySelector('.unit-category')?.textContent.toLowerCase() || '';
                const unitDescription = card.querySelector('.unit-description')?.textContent.toLowerCase() || '';

                const matches = unitName.includes(searchTerm) ||
                              unitCategory.includes(searchTerm) ||
                              unitDescription.includes(searchTerm);

                card.style.display = matches ? '' : 'none';
            });

            // Show no results message
            const visibleCards = Array.from(unitCards).filter(card => card.style.display !== 'none');
            let noResultsMsg = document.querySelector('.units-no-results-message');

            if (visibleCards.length === 0 && searchTerm) {
                if (!noResultsMsg) {
                    noResultsMsg = document.createElement('div');
                    noResultsMsg.className = 'units-no-results-message';
                    noResultsMsg.style.cssText = 'padding: 3rem; text-align: center; color: var(--text-secondary); grid-column: 1 / -1;';
                    noResultsMsg.innerHTML = `
                        <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                        <div style="font-size: 1.1rem; font-weight: 500; margin-bottom: 0.5rem;">No units found</div>
                        <div>Try searching for "toilet", "radiator", or "bathroom"</div>
                    `;
                    const unitsGrid = document.querySelector('.units-grid');
                    if (unitsGrid) {
                        unitsGrid.appendChild(noResultsMsg);
                    }
                }
            } else if (noResultsMsg) {
                noResultsMsg.remove();
            }
        }, 300); // Debounce search
    });
}

// Quick Tab Switching (All Units, Favorites, Recently Used)
document.querySelectorAll('.quick-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const tabType = tab.dataset.tab;

        // Update active tab
        document.querySelectorAll('.quick-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Filter unit cards
        const unitCards = document.querySelectorAll('.unit-card');

        unitCards.forEach(card => {
            switch(tabType) {
                case 'all':
                    card.style.display = '';
                    break;
                case 'favorites':
                    // Show only favorited cards
                    const isFavorite = card.querySelector('.btn-favorite.active');
                    card.style.display = isFavorite ? '' : 'none';
                    break;
                case 'recent':
                    // Show only recently used cards (demo: first 3)
                    const cardIndex = Array.from(unitCards).indexOf(card);
                    card.style.display = cardIndex < 3 ? '' : 'none';
                    break;
            }
        });

        // Update count badge
        const visibleCards = Array.from(unitCards).filter(card => card.style.display !== 'none');
        const badge = tab.querySelector('.tab-badge');
        if (badge) {
            badge.textContent = visibleCards.length;
        }
    });
});

// Favorite Toggle
document.querySelectorAll('.btn-favorite').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = btn.classList.contains('active');

        if (isActive) {
            btn.classList.remove('active');
            btn.innerHTML = '☆';
            showToast('Removed from favorites', 'info');
        } else {
            btn.classList.add('active');
            btn.innerHTML = '★';
            showToast('Added to favorites', 'success');
        }

        // Update favorites count in tab
        const favoritesTab = document.querySelector('.quick-tab[data-tab="favorites"]');
        if (favoritesTab) {
            const badge = favoritesTab.querySelector('.tab-badge');
            if (badge) {
                const currentCount = parseInt(badge.textContent);
                badge.textContent = isActive ? currentCount - 1 : currentCount + 1;
            }
        }
    });
});

// Category Filter
document.querySelectorAll('.category-filter').forEach(filter => {
    filter.addEventListener('click', () => {
        const category = filter.dataset.category;

        // Update active filter
        document.querySelectorAll('.category-filter').forEach(f => f.classList.remove('active'));
        filter.classList.add('active');

        // Filter unit cards
        const unitCards = document.querySelectorAll('.unit-card');

        unitCards.forEach(card => {
            if (category === 'all') {
                card.style.display = '';
            } else {
                const cardCategory = card.querySelector('.unit-category')?.textContent.toLowerCase();
                card.style.display = cardCategory === category ? '' : 'none';
            }
        });
    });
});

// Save Custom Unit
function saveAsMyUnit(unitId) {
    const unitCard = document.querySelector(`.unit-card[data-unit-id="${unitId}"]`);
    if (!unitCard) {
        showToast('Unit saved to your library', 'success');
        return;
    }

    const unitName = unitCard.querySelector('.unit-title')?.textContent || 'Unit';

    showToast(`"${unitName}" saved to your custom units`, 'success', 3000);

    // Animate the card
    unitCard.style.transform = 'scale(0.95)';
    setTimeout(() => {
        unitCard.style.transform = '';
    }, 200);
}

// Initialize Units Features
console.log('Units & Assemblies features initialized');
console.log('- Search units with natural language');
console.log('- Toggle favorites with star icon');
console.log('- Switch between All/Favorites/Recent tabs');
console.log('- View detailed unit breakdowns');

// ============================================
// TENDER IMPORT FUNCTIONALITY (User Journey 3)
// ============================================

// Drag & Drop Upload Zone
const uploadZone = document.getElementById('tender-upload-zone');
const fileInput = document.getElementById('tender-file-input');

if (uploadZone && fileInput) {
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // Highlight drop zone when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadZone.addEventListener(eventName, () => {
            uploadZone.classList.add('dragging');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadZone.addEventListener(eventName, () => {
            uploadZone.classList.remove('dragging');
        }, false);
    });

    // Handle dropped files
    uploadZone.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleTenderFile(files[0]);
        }
    }, false);

    // Handle file selection via input
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleTenderFile(e.target.files[0]);
        }
    });

    // Click to open file browser
    uploadZone.addEventListener('click', () => {
        fileInput.click();
    });
}

// Handle Tender File Upload
function handleTenderFile(file) {
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'text/csv'];

    if (!allowedTypes.includes(file.type)) {
        showToast('Unsupported file type. Please upload PDF, Excel, or CSV files.', 'error');
        return;
    }

    // Validate file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
        showToast('File too large. Maximum size is 50MB.', 'error');
        return;
    }

    // Show success message
    showToast(`Uploading ${file.name}...`, 'info', 2000);

    // Simulate file upload and processing
    setTimeout(() => {
        showToast('File uploaded successfully!', 'success');

        // Navigate to processing view
        setTimeout(() => {
            showProcessingView();
        }, 1000);
    }, 1500);
}

// Show Processing View with Animation
function showProcessingView() {
    // Switch to processing view
    document.querySelectorAll('.journey-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.view === 'tender-processing') {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById('tender-processing-view').classList.add('active');

    // Simulate processing steps
    simulateProcessing();
}

// Simulate AI Processing Steps
function simulateProcessing() {
    const steps = [
        { delay: 0, selector: '.processing-step:nth-child(1)', action: 'complete' },
        { delay: 2000, selector: '.processing-step:nth-child(2)', action: 'active' },
        { delay: 5000, selector: '.processing-step:nth-child(2)', action: 'complete' },
        { delay: 5500, selector: '.processing-step:nth-child(3)', action: 'active' },
        { delay: 8000, selector: '.processing-step:nth-child(3)', action: 'complete' },
        { delay: 8500, selector: '.processing-step:nth-child(4)', action: 'active' },
        { delay: 10000, selector: '.processing-step:nth-child(4)', action: 'complete' },
        { delay: 10500, selector: '.processing-step:nth-child(5)', action: 'active' },
        { delay: 12000, selector: '.processing-step:nth-child(5)', action: 'complete' }
    ];

    steps.forEach(step => {
        setTimeout(() => {
            const element = document.querySelector(step.selector);
            if (element) {
                element.classList.remove('pending', 'active', 'completed');
                element.classList.add(step.action);
            }
        }, step.delay);
    });

    // Navigate to preview view after processing completes
    setTimeout(() => {
        showPreviewView();
    }, 13000);
}

// Show Preview & Correct View
function showPreviewView() {
    document.querySelectorAll('.journey-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.view === 'tender-preview') {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById('tender-preview-view').classList.add('active');

    showToast('Tender parsing complete! Review the extracted lines.', 'success', 3000);
}

// Tender Filter Tabs
document.querySelectorAll('.tender-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;

        // Update active tab
        document.querySelectorAll('.tender-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Filter rows
        const rows = document.querySelectorAll('.tender-row');

        rows.forEach(row => {
            const confidence = row.dataset.confidence;

            switch(filter) {
                case 'all':
                    row.style.display = '';
                    break;
                case 'high':
                    row.style.display = confidence === 'high' ? '' : 'none';
                    break;
                case 'review':
                    row.style.display = confidence === 'review' ? '' : 'none';
                    break;
                case 'error':
                    row.style.display = confidence === 'error' ? '' : 'none';
                    break;
            }
        });
    });
});

// Select All Checkbox
const selectAllCheckbox = document.getElementById('select-all-lines');
if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.row-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = e.target.checked;
        });
        updateSelectionCount();
    });
}

// Individual Row Checkboxes
document.querySelectorAll('.row-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        updateSelectionCount();
    });
});

// Update Selection Count
function updateSelectionCount() {
    const selectedCount = document.querySelectorAll('.row-checkbox:checked').length;
    const countElement = document.getElementById('selected-count');
    if (countElement) {
        countElement.textContent = `${selectedCount} line${selectedCount !== 1 ? 's' : ''} selected`;
    }
}

// Accept All High Confidence Lines
function acceptAllHighConfidence() {
    const highConfidenceRows = document.querySelectorAll('.high-confidence-row');
    highConfidenceRows.forEach(row => {
        const checkbox = row.querySelector('.row-checkbox');
        if (checkbox) {
            checkbox.checked = true;
        }
    });
    updateSelectionCount();
    showToast(`${highConfidenceRows.length} high-confidence lines selected`, 'success');
}

// Show Review Items
function showReviewItems() {
    const reviewTab = document.querySelector('.tender-tab[data-filter="review"]');
    if (reviewTab) {
        reviewTab.click();
    }
}

// Show Error Items
function showErrorItems() {
    const errorTab = document.querySelector('.tender-tab[data-filter="error"]');
    if (errorTab) {
        errorTab.click();
    }
}

// Edit Tender Line
function editTenderLine(lineId) {
    showToast(`Editing line ${lineId}`, 'info');
    // In real implementation, this would open an inline editor or modal
}

// Delete Tender Line
function deleteTenderLine(lineId) {
    const confirmed = confirm(`Delete line ${lineId}? This action cannot be undone.`);
    if (confirmed) {
        const row = document.querySelector(`.tender-row[data-line="${lineId}"]`);
        if (row) {
            row.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                row.remove();
                showToast(`Line ${lineId} deleted`, 'success');
            }, 300);
        }
    }
}

// Deselect All
function deselectAll() {
    document.querySelectorAll('.row-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });
    const selectAll = document.getElementById('select-all-lines');
    if (selectAll) {
        selectAll.checked = false;
    }
    updateSelectionCount();
}

// Delete Selected Lines
function deleteSelected() {
    const selectedCheckboxes = document.querySelectorAll('.row-checkbox:checked');
    if (selectedCheckboxes.length === 0) {
        showToast('No lines selected', 'info');
        return;
    }

    const confirmed = confirm(`Delete ${selectedCheckboxes.length} selected lines? This action cannot be undone.`);
    if (confirmed) {
        selectedCheckboxes.forEach(checkbox => {
            const row = checkbox.closest('.tender-row');
            if (row) {
                row.style.animation = 'slideOut 0.3s ease-in';
                setTimeout(() => row.remove(), 300);
            }
        });

        setTimeout(() => {
            showToast(`${selectedCheckboxes.length} lines deleted`, 'success');
            updateSelectionCount();
        }, 350);
    }
}

// Import Selected Lines
function importSelected() {
    const selectedCheckboxes = document.querySelectorAll('.row-checkbox:checked');
    if (selectedCheckboxes.length === 0) {
        showToast('No lines selected', 'info');
        return;
    }

    showToast(`Importing ${selectedCheckboxes.length} lines...`, 'info', 2000);

    setTimeout(() => {
        showSuccessView();
    }, 2000);
}

// Import All Tender Lines
function importTenderLines() {
    const allRows = document.querySelectorAll('.tender-row').length;

    showToast(`Importing ${allRows} lines to estimate...`, 'info', 2000);

    setTimeout(() => {
        showSuccessView();
    }, 2000);
}

// Show Success View
function showSuccessView() {
    document.querySelectorAll('.journey-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.view === 'tender-success') {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById('tender-success-view').classList.add('active');

    showToast('Import successful! 247 lines added to estimate.', 'success', 3000);
}

// Show Tender Upload View
function showTenderUpload() {
    document.querySelectorAll('.journey-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.view === 'tender-upload') {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById('tender-upload-view').classList.add('active');
}

// Auto-calculate total when editing cells
document.querySelectorAll('.editable-cell').forEach(cell => {
    cell.addEventListener('input', (e) => {
        const row = cell.closest('.tender-row');
        if (!row) return;

        // Calculate total if quantity, unit price changed
        const quantityCell = row.querySelector('td:nth-child(5)');
        const priceCell = row.querySelector('td:nth-child(7)');
        const totalCell = row.querySelector('.total-cell');

        if (quantityCell && priceCell && totalCell) {
            const quantity = parseFloat(quantityCell.textContent) || 0;
            const price = parseFloat(priceCell.textContent.replace(/[^0-9.-]+/g, '')) || 0;
            const total = quantity * price;

            totalCell.textContent = `DKK ${total.toLocaleString('da-DK', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
        }

        // Visual feedback for edited cells
        cell.style.background = 'rgba(255, 107, 53, 0.1)';
        setTimeout(() => {
            cell.style.background = '';
        }, 1000);
    });
});

// Keyboard shortcuts for tender import
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Shift + I to import all
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        const importBtn = document.querySelector('.view.active button[onclick*="importTenderLines"]');
        if (importBtn) {
            importBtn.click();
        }
    }

    // Ctrl/Cmd + A to select all (in tender preview view)
    if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        const previewView = document.getElementById('tender-preview-view');
        if (previewView && previewView.classList.contains('active')) {
            e.preventDefault();
            const selectAll = document.getElementById('select-all-lines');
            if (selectAll) {
                selectAll.checked = true;
                selectAll.dispatchEvent(new Event('change'));
            }
        }
    }
});

// Initialize Tender Import Features
console.log('AI Tender Import features initialized');
console.log('- Drag & drop tender documents');
console.log('- AI parsing with confidence scoring');
console.log('- Inline editing for corrections');
console.log('- Bulk actions for efficient review');
console.log('- Keyboard shortcuts: Ctrl+Shift+I (import), Ctrl+A (select all)');
