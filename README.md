# EG STC CalWin - Trust-First Pricing System Mockup

Interactive HTML/CSS mockup showcasing all 6 MVP features designed to rebuild trust in pricing from 2/5 to 5/5.

## Overview

This mockup addresses the critical trust crisis where 67% of customers rate trust in CalWin pricing ≤2/5. The solution implements transparent, accurate, and compliant pricing with real-time data integration.

## MVP Features Included

### 1. **Cost Price Prominence**
- Cost prices displayed by default (NOT list prices)
- List prices shown as secondary/crossed out
- Clear labeling: "Cost Price (incl. rebates)"
- Eliminates list price confusion

### 2. **Price Confidence Indicators**
- **Freshness indicators:**
  - 🟢 Green (<7 days): Fresh prices
  - 🟡 Yellow (7-30 days): Aging prices
  - 🔴 Red (>30 days): Stale prices requiring verification
- **Status badges:**
  - ✅ Verified: Direct from supplier system
  - ⚠️ Estimated: Calculated or interpolated
  - ❌ Unavailable: Manual entry required
- Source attribution visible on hover
- Status summary dashboard

### 3. **Rebates Automatically Applied from DataHub**
- Automatic rebate calculation from supplier agreements
- Transparent breakdown modal showing:
  - List price
  - Rebate percentage and amount
  - Final cost price
  - Agreement source and validity
- Override capability for special cases
- Solves AC Nielsen discount agreement issues

### 4. **Labor Rate Accuracy (Compliance Critical)**
- Akkord-based calculations matching Danish standards
- Union-verified rates with compliance badges
- Detailed breakdown showing:
  - Base wage
  - Overtime/weekend supplements
  - Social costs
  - Overhead
- Source references to TEKNIQ collective agreements
- Exact match with published wage tariffs
- Solves overtime supplement (overtidstillæg) discrepancies

### 5. **Multi-Supplier Comparison**
- Side-by-side comparison across 3+ suppliers
- Shows for each supplier:
  - Cost price (after rebates)
  - List price
  - Rebate percentage
  - Lead time
  - Availability status
  - Delivery cost
  - Total cost
- Best price and best total indicators
- One-click supplier selection

### 6. **Price Refresh Capability**
- One-click "Refresh All Prices" button
- Smart refresh options:
  - Refresh stale prices only (>30 days)
  - Refresh stale + aging (>7 days)
  - Refresh all prices
- Price change comparison showing:
  - Old vs new prices
  - Percentage change
  - Visual indicators for increases/decreases
- Individual price refresh per material

## Files Included

- **index.html** - Main application structure with all views and modals
- **styles.css** - Complete styling with EG STC orange branding
- **script.js** - Interactive features and functionality
- **README.md** - This documentation file

## How to Use

### Opening the Mockup
1. Navigate to the folder: `C:\Users\mshar\OneDrive - EG A S\Documents\STC-ClaudeMockup`
2. Double-click `index.html` to open in your web browser
3. Recommended browsers: Chrome, Firefox, Edge (any modern browser)

### Navigation
- **Materials Tab**: Main pricing view with all materials (default view)
- **Labor Rates Tab**: Labor rate calculations with union compliance
- **Search**: Type to filter materials by name, SKU, or supplier

### Interactive Features

#### Materials View
1. **View Rebate Breakdown** (📊 icon)
   - Click to see detailed rebate calculation
   - Shows list price, rebate amount, and cost price
   - Displays agreement source and validity

2. **Compare Suppliers** (⚖️ icon)
   - Opens side-by-side supplier comparison
   - Compare prices, lead times, availability, and total costs
   - Select alternative supplier with one click

3. **Refresh Single Price** (🔄 icon)
   - Updates individual material price from DataHub
   - Shows loading state during refresh
   - Updates freshness indicator

4. **Refresh All Prices** (top right button)
   - Opens modal with refresh options
   - Choose scope: stale only, aging + stale, or all
   - Shows price changes after refresh

5. **Search Materials** (search box top right)
   - Real-time search filtering
   - Searches across material name, SKU, and supplier
   - Keyboard shortcut: Ctrl/Cmd + K

#### Labor Rates View
- View 4 labor rate types:
  - Standard Labor
  - Overtime (Overtidstillæg)
  - Weekend Work
  - Akkord (Piece Rate)
- Each shows:
  - Total hourly rate
  - Detailed cost breakdown
  - Union compliance badge
  - Source collective agreement reference

### Keyboard Shortcuts
- **Ctrl/Cmd + K**: Focus search box
- **Ctrl/Cmd + R**: Open refresh prices modal
- **Escape**: Close any open modal

## Design Features

### Color Scheme (EG STC Branding)
- **Primary Orange**: `#FF6B35`
- **Orange Dark**: `#E55A28`
- **Orange Light**: `#FF8C5A`
- **Secondary Orange**: `#FFB38A`
- **Accent Orange**: `#FFA366`

### Status Colors
- **Fresh (Good)**: Green `#10B981`
- **Aging (Warning)**: Yellow/Amber `#F59E0B`
- **Stale (Critical)**: Red `#EF4444`

### Visual Hierarchy
1. **Cost Price**: Large, bold, orange - most prominent
2. **List Price**: Small, gray, crossed out - secondary
3. **Rebate Info**: Green text showing rebate applied
4. **Confidence Indicators**: Color-coded dots and badges

## User Journeys Demonstrated

### Journey 1: Contractor Needs to Trust Material Prices
**Persona**: Lars Printz (Trust 2/5 → Target 5/5)

1. Opens Materials view
2. Sees cost prices prominently displayed (not list prices)
3. Notices green freshness indicator: "Updated 3 days ago"
4. Sees ✅ Verified badge for confidence
5. Clicks 📊 to view rebate breakdown
6. Sees transparent calculation: List price - 18% rebate = Cost price
7. Sees source: "Kemp & Lauridsen Annual Agreement 2025"
8. **Result**: Full transparency builds trust

### Journey 2: Verify Labor Rates Match Union Requirements
**Persona**: Lars Printz (Labor rate compliance concern)

1. Clicks "Labor Rates" tab
2. Sees "Overtime (Overtidstillæg)" card
3. Sees rate: DKK 485.20/hour
4. Notices ✅ Union Verified badge
5. Reviews breakdown showing overtime supplement correctly calculated
6. Sees source: "TEKNIQ Overenskomst 2024-2027, §12"
7. Sees effective date: "1 March 2024"
8. **Result**: Matches published wage tariffs exactly

### Journey 3: Compare Suppliers to Find Best Price
**Persona**: CH VVS (Trust 2/5, needs cost prices and comparison)

1. Finds material in list
2. Clicks ⚖️ Compare Suppliers icon
3. Modal shows 3 suppliers side-by-side
4. Compares:
   - Kemp & Lauridsen: DKK 1,395 total (current)
   - AC Nielsen: DKK 1,320 total (best - free delivery)
   - VVS Engros: DKK 1,580 total (slow + expensive delivery)
5. Clicks "Select" on AC Nielsen
6. **Result**: Saved DKK 75 through informed decision

### Journey 4: Update Stale Prices Before Large Bid
**Persona**: Lars Printz (DKK 500K+ project, needs current prices)

1. Sees status summary: "12 stale prices (>30 days)"
2. Clicks "Refresh All Prices" button
3. Selects "Refresh Stale Prices Only"
4. Clicks "Start Refresh"
5. System updates 12 materials from DataHub
6. Sees price change results:
   - PEX Pipe: DKK 1,245 → DKK 1,175 (-5.6%) 🟢
   - Copper Pipe: DKK 342 → DKK 368 (+7.6%) 🔴
7. **Result**: Accurate bid based on current prices

### Journey 5: Understand Why Price Changed
**Persona**: Benny Johansen (Trust 0/5 - lost money previously)

1. Sees price with yellow aging indicator
2. Clicks 🔄 to refresh individual price
3. Price updates and shows freshness: "Updated just now"
4. Clicks 📊 to see rebate breakdown
5. Sees complete transparency:
   - Agreement source
   - Rebate type and percentage
   - Valid until date
   - Last DataHub update
6. **Result**: Full visibility into pricing logic

### Journey 6: Verify Pricing Before Submitting Large Estimate
**Persona**: Raklev Smedene (Trust 3/5, wants confidence)

1. Reviews estimate materials
2. Checks confidence indicators - all green or yellow
3. Clicks "Refresh All Prices" to ensure current data
4. Reviews any price changes
5. For critical items, clicks 📊 to verify rebate application
6. Sees all prices have ✅ Verified badges
7. **Result**: Submits estimate with confidence

## Technical Implementation Notes

### Responsiveness
- Optimized for desktop (primary use case)
- Responsive design works on tablets and mobile
- Tables scroll horizontally on small screens

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Uses CSS Grid, Flexbox, and modern JavaScript
- No external dependencies (pure HTML/CSS/JS)

### Performance
- Lightweight (<100KB total)
- Fast load times
- Smooth animations and transitions
- Debounced search (300ms)

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Proper ARIA labels (can be enhanced)
- Color contrast meets WCAG guidelines
- Hover tooltips for additional context

## Future Enhancements (MLP Scope)

The following features are documented but not included in this mockup:

1. **Managed Discount Service**
   - EG negotiates supplier agreements
   - Subscription service model

2. **Advanced Price Analytics**
   - Price trends over time
   - Seasonal patterns
   - Outlier detection

3. **Predictive Pricing**
   - Price increase warnings
   - Lock-in suggestions

4. **Price Alerts**
   - Significant change notifications
   - Threshold alerts

5. **Historical Price Tracking**
   - Past pricing data
   - Invoice vs quote validation

6. **Bulk Price Updates**
   - Update across multiple estimates
   - Cross-estimate price sync

## Success Metrics

This solution targets:

- **Trust Score**: 2/5 → 5/5
- **Customer Adoption**: From competitor tools back to CalWin
- **Manual Verification**: Eliminate need for external price checks
- **Bid Accuracy**: Zero money lost due to pricing errors
- **Compliance**: 100% match with union wage tariffs

## Contact & Support

For questions or feedback about this mockup:
- Review with product team
- User testing with customers (Lars Printz, CH VVS, Benny Johansen)
- Iterate based on feedback

---

**Version**: 1.0
**Created**: December 2025
**Purpose**: MVP Trust-First Pricing System Mockup
**Status**: Ready for user testing and stakeholder review
# EG STC CalWin Mockup
