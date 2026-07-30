Absolutely. Below is a **master prompt** you can give directly to an AI coding agent. It is written to make the agent treat this as a **production-grade CMMS product**, not a demo or basic CRUD application.

I have also made the architecture explicit so the agent does not make arbitrary technology choices.

# MASTER DEVELOPMENT PROMPT — PRODUCTION-GRADE CMMS

## 1. PROJECT OBJECTIVE

Build a complete, production-ready **Computerized Maintenance Management System (CMMS)** for company deployment.

The system must allow organizations to manage:

* Physical assets and equipment
* Locations and facilities
* Maintenance requests
* Work orders
* Preventive maintenance
* Corrective maintenance
* Emergency maintenance
* Technicians and maintenance teams
* Maintenance schedules
* Inspections
* Checklists
* Spare parts and inventory
* Vendors and contractors
* Procurement and purchase requests
* Maintenance costs
* Equipment downtime
* Asset history
* Documents and media
* Notifications
* Dashboards
* Reports
* User roles and permissions
* Audit logs
* Real-time communication
* QR-code-based asset access
* Maintenance analytics
* System configuration

The final product must be suitable for deployment and actual use by a medium-to-large company.

Do NOT build a prototype, mockup, proof of concept, or collection of disconnected CRUD pages.

Build a complete, integrated application with proper backend architecture, database relationships, authentication, authorization, validation, error handling, security, responsive UI, logging, real-time functionality, reporting, and deployment configuration.

---

# 2. REQUIRED TECHNOLOGY STACK

## Frontend

Use:

* React.js
* React
* TypeScript
* Responsive design
* Modern component architecture

The frontend must communicate with the backend exclusively through APIs/WebSocket functionality.

Do not put business logic that belongs to the backend into the frontend.

---

## Backend

Use:

* Node.js
* Express.js
* TypeScript
* REST API architecture
* WebSocket for real-time communication
* JWT authentication

Structure the backend using a clean architecture such as:

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── validators/
│   ├── websocket/
│   ├── utils/
│   ├── jobs/
│   ├── notifications/
│   ├── reports/
│   ├── constants/
│   └── app.ts
├── uploads/
├── tests/
└── server.ts
```

Use separation of concerns.

Controllers should not contain large amounts of business logic.

Business logic should primarily live inside services.

---

# 3. DATABASE

Use:

* MySQL
* Sequelize ORM
* Sequelize migrations
* Sequelize seeders

Do NOT rely on `sequelize.sync({ alter: true })` as the production database strategy.

Create proper migrations for all database changes.

Use:

* Foreign keys
* Indexes
* Unique constraints
* Composite indexes where appropriate
* Soft deletion where appropriate
* Timestamps
* Transactions for critical operations

Database design must be normalized and scalable.

---

# 4. FILE AND MEDIA UPLOADS

Use:

* Multer

Support uploading:

* Images
* Videos
* PDFs
* Documents
* Maintenance reports
* Equipment manuals
* Certificates
* Inspection evidence
* Work-order attachments
* Asset photographs

Create a proper media/file abstraction.

Every uploaded file should have metadata such as:

```text
id
originalName
storedName
mimeType
fileSize
path
entityType
entityId
uploadedBy
createdAt
```

Validate:

* File type
* File size
* Filename
* Upload permissions

Do not trust client-provided MIME types.

Prevent executable file uploads.

The system must support deleting and downloading authorized attachments.

---

# 5. AUTHENTICATION

Implement secure JWT authentication.

Features:

* Login
* Logout
* Access tokens
* Refresh tokens
* Password hashing
* Password reset
* Password change
* Account activation/deactivation
* Session management
* Token expiration
* Refresh-token rotation where appropriate
* Login history
* Failed-login tracking
* Account lockout/rate limiting where appropriate

Never store passwords in plain text.

Use a secure password hashing algorithm such as Argon2 or bcrypt.

JWT secrets must come from environment variables.

Never hardcode secrets.

---

# 6. AUTHORIZATION / RBAC

Implement a proper Role-Based Access Control system.

Do not simply hide buttons in the frontend.

Permissions must be enforced on the backend.

Example roles:

```text
Super Administrator
Organization Administrator
Maintenance Manager
Maintenance Supervisor
Technician
Requester
Storekeeper
Procurement Officer
Vendor/Contractor
Finance/Cost Manager
Auditor
Management/Executive Viewer
```

Permissions should be granular.

Examples:

```text
assets.view
assets.create
assets.update
assets.delete

work_orders.view
work_orders.create
work_orders.assign
work_orders.approve
work_orders.complete
work_orders.close

maintenance.create
maintenance.approve
maintenance.schedule

inventory.view
inventory.issue
inventory.receive
inventory.adjust

users.manage
roles.manage
reports.view
settings.manage
audit_logs.view
```

The permission system should be extensible.

---

# 7. ORGANIZATION / MULTI-TENANCY

Design the system so it can support multiple organizations/company entities.

At minimum, support:

```text
Organization
    ├── Departments
    ├── Sites
    ├── Buildings
    ├── Locations
    ├── Users
    ├── Assets
    ├── Maintenance
    └── Inventory
```

Data belonging to one organization must not accidentally be accessible by another organization.

Implement tenant-aware authorization and filtering.

---

# 8. USER MANAGEMENT

Create complete user management.

Features:

* Create users
* Update users
* Disable users
* Delete/deactivate users
* Assign roles
* Assign departments
* Assign locations
* Assign teams
* Profile management
* Avatar
* Password management
* Login history
* Last login
* User activity
* Notification preferences

---

# 9. ORGANIZATIONAL STRUCTURE

Support:

* Organizations
* Departments
* Divisions
* Sites
* Facilities
* Buildings
* Floors
* Rooms
* Areas
* Maintenance teams

Allow assets to be associated with the appropriate location hierarchy.

Example:

```text
Company
└── Site A
    └── Building 1
        └── Floor 2
            └── Room 203
                └── AC-203
```

---

# 10. ASSET MANAGEMENT

Build a comprehensive Asset Management module.

Assets may include:

* Machines
* Vehicles
* Generators
* HVAC
* Computers
* Electrical equipment
* Pumps
* Production equipment
* Buildings
* Tools
* Facilities
* Other company-owned equipment

Asset fields should include, where applicable:

```text
Asset ID
Asset Tag
Name
Description
Category
Subcategory
Manufacturer
Model
Serial Number
Purchase Date
Installation Date
Warranty Start
Warranty End
Supplier
Purchase Cost
Current Value
Expected Life
Status
Criticality
Location
Department
Responsible Person
Maintenance Team
Parent Asset
QR Code
Meter
```

Asset statuses:

```text
Operational
Under Maintenance
Out of Service
Retired
Disposed
Lost
```

---

# 11. ASSET HIERARCHY

Support parent-child assets.

Example:

```text
Production Line 01
├── Motor 01
├── Pump 01
├── Conveyor 01
└── Control Panel 01
```

Maintenance history should be available at both parent and child levels where appropriate.

---

# 12. ASSET DOCUMENTS

Allow users to attach:

* User manuals
* Service manuals
* Warranty documents
* Purchase documents
* Certificates
* Inspection certificates
* Photos
* Videos
* Technical drawings
* Other documents

---

# 13. QR CODE SUPPORT

Every relevant asset should be able to generate a unique QR code.

When a user scans the QR code, they should be able to access an asset page according to their permissions.

Asset QR page should show:

```text
Asset information
Current status
Location
Open work orders
Maintenance history
Upcoming maintenance
Inspections
Documents
Reported problems
```

Allow downloading/printing QR codes.

---

# 14. MAINTENANCE REQUESTS

Create a maintenance request system.

Employees/requesters should be able to report:

```text
Problem
Asset
Location
Category
Priority
Description
Attachments
Photos
Videos
```

Request statuses:

```text
Submitted
Under Review
Approved
Rejected
Converted to Work Order
Cancelled
Closed
```

Allow comments and activity history.

---

# 15. WORK ORDER MANAGEMENT

Work Orders are one of the core modules.

A work order should contain:

```text
Work Order Number
Title
Description
Asset
Location
Maintenance Type
Priority
Requester
Assigned Team
Assigned Technician
Supervisor
Status
Scheduled Start
Scheduled End
Actual Start
Actual End
Estimated Labor
Actual Labor
Estimated Cost
Actual Cost
Downtime
Root Cause
Diagnosis
Resolution
Completion Notes
```

Statuses:

```text
Draft
Submitted
Pending Approval
Approved
Assigned
Scheduled
In Progress
On Hold
Completed
Pending Verification
Closed
Cancelled
```

Implement a controlled work-order lifecycle.

---

# 16. WORK ORDER ASSIGNMENT

Support assigning work orders to:

* Teams
* Individual technicians
* Multiple technicians

Allow reassignment only to authorized users.

Track:

* Who assigned it
* Who reassigned it
* When it happened
* Previous assignee
* New assignee
* Reason

---

# 17. WORK ORDER TASKS

Each work order should support multiple tasks.

Example:

```text
Work Order
├── Isolate power
├── Inspect motor
├── Replace bearing
├── Test motor
└── Restore operation
```

Technicians can mark individual tasks:

```text
Pending
In Progress
Completed
Skipped
Failed
```

---

# 18. WORK ORDER COMMENTS / ACTIVITY

Implement an activity timeline.

Example:

```text
10:02 - Request created
10:15 - Supervisor approved
10:21 - Assigned to David
11:04 - Technician started work
12:15 - Part issued
13:10 - Repair completed
13:30 - Supervisor verified
13:35 - Work order closed
```

Every important state change must be recorded.

---

# 19. CORRECTIVE MAINTENANCE

Support unplanned maintenance caused by:

* Equipment failure
* Breakdown
* Damage
* Defect
* Emergency
* User-reported issue

Track:

```text
Failure
Cause
Diagnosis
Repair
Parts
Labor
Downtime
Cost
Root Cause
Corrective Action
```

---

# 20. PREVENTIVE MAINTENANCE

Implement a full preventive maintenance engine.

Schedules should support:

### Calendar-based

```text
Daily
Weekly
Monthly
Quarterly
Semi-annually
Annually
```

### Meter-based

```text
Every 250 operating hours
Every 5,000 km
Every 10,000 cycles
```

### Hybrid

Example:

```text
Every 6 months OR 5,000 km
whichever occurs first
```

The system should automatically determine when maintenance is due.

---

# 21. PREVENTIVE MAINTENANCE TEMPLATES

Allow maintenance templates to define:

```text
Maintenance title
Asset category
Frequency
Tasks
Checklist
Required parts
Required skills
Estimated labor
Estimated duration
Priority
Instructions
```

When maintenance becomes due, automatically generate a work order.

---

# 22. MAINTENANCE CHECKLISTS

Allow checklists such as:

```text
Generator Monthly Inspection

[ ] Check engine oil
[ ] Check coolant
[ ] Check battery
[ ] Inspect belts
[ ] Inspect fuel system
[ ] Check leakage
[ ] Test emergency stop
```

Support:

* Boolean checks
* Numeric values
* Text responses
* Pass/Fail
* Notes
* Photos

---

# 23. INSPECTIONS

Create a separate inspection system.

Support:

* Scheduled inspections
* Ad-hoc inspections
* Safety inspections
* Equipment inspections
* Facility inspections

Inspection results should be stored permanently.

Failed inspection items can optionally generate maintenance requests/work orders.

---

# 24. ASSET METERS

Support meters such as:

* Hours
* Kilometers
* Cycles
* Runtime
* Production units

Allow users to enter meter readings.

Use readings to trigger preventive maintenance.

---

# 25. INVENTORY / SPARE PARTS

Create a full spare-parts inventory module.

Fields:

```text
Part Number
SKU
Name
Description
Category
Manufacturer
Unit
Quantity
Minimum Stock
Maximum Stock
Reorder Level
Unit Cost
Storage Location
Supplier
```

Support:

* Stock receiving
* Stock issuing
* Stock adjustment
* Stock transfer
* Stock reservation
* Stock return
* Damaged stock
* Expired stock
* Stock counting

---

# 26. INVENTORY TRANSACTIONS

Every inventory change must create a transaction.

Example:

```text
Received
Issued
Returned
Transferred
Adjusted
Consumed
Damaged
Expired
```

Track:

```text
Part
Quantity
Previous Quantity
New Quantity
User
Reference
Work Order
Date
Reason
```

Do not directly change inventory quantities without recording the transaction.

---

# 27. WORK ORDER PART CONSUMPTION

Technicians should be able to request/use parts against work orders.

Example:

```text
WO-00125

Parts:
Oil Filter x1
Engine Oil x5L
Bearing x2
```

When approved/issued, inventory should automatically update inside a database transaction.

---

# 28. LOW-STOCK ALERTS

Implement automatic alerts when inventory reaches reorder level.

Dashboard should show:

```text
Low Stock
Out of Stock
Recently Received
Most Used Parts
```

---

# 29. VENDOR MANAGEMENT

Manage external vendors and contractors.

Vendor fields:

```text
Company
Contact Person
Phone
Email
Address
Services
Contract
Contract Start
Contract End
Rating
Status
```

Track vendor maintenance work and costs.

---

# 30. PROCUREMENT

Implement:

```text
Purchase Request
Purchase Approval
Purchase Order
Supplier
Received Items
```

Maintenance staff should be able to request parts that are unavailable.

Example:

```text
Technician
   ↓
Part Request
   ↓
Supervisor Approval
   ↓
Procurement
   ↓
Purchase Order
   ↓
Goods Received
   ↓
Inventory Updated
```

---

# 31. COST MANAGEMENT

Track maintenance costs from:

```text
Labor
Spare Parts
External Vendors
Transportation
Other Expenses
```

Associate costs with:

* Assets
* Work orders
* Departments
* Locations
* Maintenance types

---

# 32. DOWNTIME MANAGEMENT

Track:

```text
Failure Start
Failure End
Downtime Duration
Cause
Asset
Work Order
Production Impact
```

Allow dashboards to identify assets with excessive downtime.

---

# 33. ROOT CAUSE ANALYSIS

Support recording:

```text
Failure
Immediate Cause
Root Cause
Corrective Action
Preventive Action
Responsible Person
Completion Date
```

Allow root cause categories.

---

# 34. NOTIFICATIONS

Build a centralized notification system.

Support:

* In-app notifications
* Real-time WebSocket notifications
* Email-ready architecture
* Optional SMS-ready architecture

Notifications for:

```text
New request
Work order assignment
Work order status change
Approval request
Maintenance due
Maintenance overdue
Low stock
Purchase request
Inspection failure
Asset status change
Comment/mention
```

Do not hardcode notification logic inside controllers.

Create a notification service.

---

# 35. WEBSOCKET / REAL-TIME SYSTEM

Use WebSocket for real-time functionality.

The system should support real-time:

* Notifications
* Work-order updates
* Maintenance request updates
* Comments
* Assignment updates
* Dashboard updates
* User presence where appropriate

When a technician updates a work order, authorized users viewing that work order should see the update without manually refreshing.

Implement:

```text
Authentication
Authorization
Connection management
Room/channel management
Organization isolation
User-specific events
Entity-specific rooms
Reconnect handling
```

Do not broadcast sensitive information to unauthorized users.

---

# 36. REAL-TIME COMMENTS / CHAT

Work orders and maintenance requests should support real-time comments.

Users should be able to:

* Add comments
* Reply
* Mention users where appropriate
* Attach files
* See timestamps
* See author
* Receive real-time updates

Store all comments permanently in MySQL.

---

# 37. DASHBOARD

Create a professional dashboard.

Display:

```text
Total Assets
Operational Assets
Assets Under Maintenance
Open Work Orders
Overdue Work Orders
Due Today
Preventive Maintenance Due
Failed Inspections
Low Stock Items
Open Requests
Downtime
Maintenance Cost
```

Charts:

```text
Maintenance by Month
Corrective vs Preventive
Work Orders by Status
Work Orders by Priority
Asset Failures
Maintenance Costs
Downtime
Technician Workload
Top Problematic Assets
Spare Part Consumption
```

Dashboard must respect organization/user permissions.

---

# 38. REPORTING

Create a comprehensive reporting module.

Reports should include:

### Asset reports

* Asset register
* Asset history
* Asset lifecycle
* Asset status
* Asset costs

### Maintenance reports

* Work order report
* Preventive maintenance compliance
* Corrective maintenance
* Overdue maintenance
* Maintenance by asset
* Maintenance by technician
* Maintenance by location

### Inventory reports

* Current stock
* Low stock
* Stock movement
* Part consumption
* Inventory valuation
* Parts used per asset

### Cost reports

* Maintenance costs
* Cost per asset
* Cost per department
* Cost per location
* Labor cost
* Parts cost
* Vendor cost

### Reliability reports

* MTBF
* MTTR
* Failure frequency
* Downtime
* Asset reliability

---

# 39. REPORT FILTERING

Reports must support filters such as:

```text
Date range
Organization
Site
Building
Department
Asset
Asset category
Maintenance type
Technician
Team
Vendor
Priority
Status
```

Allow exporting reports to appropriate formats such as CSV and PDF where practical.

---

# 40. SEARCH

Implement global search.

Search across:

```text
Assets
Work Orders
Requests
Users
Parts
Vendors
Locations
```

Support:

* Exact search
* Partial search
* Asset tag
* Serial number
* Work-order number
* Part number

---

# 41. PAGINATION / FILTERING / SORTING

All large datasets must support:

* Server-side pagination
* Filtering
* Sorting
* Searching

Do not load thousands of records into the browser unnecessarily.

---

# 42. FRONTEND APPLICATION

Build a professional enterprise UI.

Use React.js and TypeScript.

Main navigation:

```text
Dashboard

Maintenance
├── Requests
├── Work Orders
├── Preventive Maintenance
├── Inspections
└── Maintenance Calendar

Assets
├── All Assets
├── Asset Categories
├── Asset Locations
├── Asset History
└── QR Codes

Inventory
├── Parts
├── Stock
├── Transactions
├── Low Stock
└── Requests

Procurement
├── Purchase Requests
├── Purchase Orders
└── Suppliers

People
├── Users
├── Technicians
├── Teams
└── Roles & Permissions

Locations
├── Sites
├── Buildings
├── Floors
└── Areas

Reports
Analytics

Notifications

Settings
```

---

# 43. UI REQUIREMENTS

The UI must be:

* Professional
* Responsive
* Desktop-friendly
* Tablet-friendly
* Mobile-friendly
* Accessible
* Consistent
* Fast
* Easy to navigate

Do not create unnecessarily complicated interfaces.

Use:

* Tables
* Filters
* Search
* Modal dialogs
* Drawers
* Forms
* Status badges
* Confirmation dialogs
* Toast notifications
* Empty states
* Loading states
* Skeleton loaders
* Error states

---

# 44. ASSET DETAIL PAGE

Create a comprehensive asset detail page with tabs:

```text
Overview
Maintenance
Work Orders
Inspections
Parts
Documents
Costs
Downtime
History
```

Display the complete asset lifecycle.

---

# 45. WORK ORDER DETAIL PAGE

Create a professional work-order workspace containing:

```text
Overview
Tasks
Checklist
Assigned Team
Technicians
Parts
Costs
Attachments
Comments
Activity History
Timeline
```

Technicians should be able to update work orders from this page.

---

# 46. MAINTENANCE CALENDAR

Create a calendar view showing:

* Preventive maintenance
* Scheduled work orders
* Inspections
* Overdue jobs

Support:

* Month
* Week
* Day

Allow authorized users to reschedule maintenance.

---

# 47. APPROVAL WORKFLOWS

Implement configurable approval workflows.

Examples:

```text
Maintenance Request
     ↓
Supervisor Approval
     ↓
Work Order
```

and:

```text
Purchase Request
     ↓
Manager Approval
     ↓
Procurement
```

Approval history must be permanently stored.

---

# 48. AUDIT LOGGING

Create comprehensive audit logs.

Track:

```text
User
Action
Entity
Entity ID
Old Values
New Values
IP Address
User Agent
Timestamp
```

Examples:

```text
Asset created
Asset modified
Work order assigned
Work order status changed
Inventory adjusted
User permission changed
Purchase approved
Maintenance deleted
```

Audit logs must not be editable by ordinary users.

---

# 49. SECURITY

Implement production-grade security.

At minimum:

* JWT authentication
* Password hashing
* RBAC
* Input validation
* Request validation
* SQL injection protection through Sequelize
* XSS protection
* CSRF considerations where applicable
* CORS configuration
* Helmet/security headers
* Rate limiting
* Login throttling
* Secure file uploads
* File access authorization
* Request size limits
* Environment variables
* No secrets in source code
* Proper error handling
* Secure logging
* Audit logging

Never return sensitive information in API responses.

Never expose stack traces in production.

---

# 50. API DESIGN

Build a clean REST API.

Example:

```text
/api/v1/auth
/api/v1/users
/api/v1/organizations
/api/v1/roles
/api/v1/permissions
/api/v1/assets
/api/v1/locations
/api/v1/maintenance-requests
/api/v1/work-orders
/api/v1/preventive-maintenance
/api/v1/inspections
/api/v1/inventory
/api/v1/parts
/api/v1/vendors
/api/v1/purchase-requests
/api/v1/purchase-orders
/api/v1/reports
/api/v1/notifications
/api/v1/audit-logs
```

Use consistent API response formats.

Example:

```json
{
  "success": true,
  "message": "Work order created successfully",
  "data": {}
}
```

For errors:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {}
}
```

Use appropriate HTTP status codes.

---

# 51. VALIDATION

Validate all input on the backend.

Examples:

* Required fields
* String length
* Numeric ranges
* Dates
* Enums
* Foreign keys
* File types
* File sizes
* Permissions

Frontend validation is useful for UX, but backend validation is mandatory.

---

# 52. TRANSACTIONS

Use database transactions for critical multi-step operations.

Examples:

### Work order completion

```text
Complete Work Order
     ↓
Update work order
     ↓
Record labor
     ↓
Consume parts
     ↓
Update inventory
     ↓
Record cost
     ↓
Record activity
     ↓
Commit
```

If any critical step fails, rollback the transaction.

---

# 53. ERROR HANDLING

Create centralized error handling.

Handle:

```text
ValidationError
AuthenticationError
AuthorizationError
NotFoundError
DatabaseError
FileUploadError
BusinessRuleError
UnexpectedError
```

Do not duplicate error handling logic everywhere.

---

# 54. BACKGROUND JOBS

Where appropriate, implement background jobs for:

* Generating scheduled maintenance
* Checking overdue work orders
* Checking upcoming maintenance
* Low-stock detection
* Notifications
* Report generation
* Cleanup tasks

Do not perform expensive operations synchronously inside HTTP requests when avoidable.

---

# 55. BUSINESS RULES

Implement important rules such as:

* A closed work order cannot be modified except by authorized users.
* Only authorized users can assign work orders.
* A technician cannot complete a work order that is not assigned/authorized for them.
* Inventory cannot go negative unless explicitly configured.
* Preventive maintenance should not create duplicate work orders for the same scheduled occurrence.
* Deleted assets with historical maintenance data should normally be archived rather than physically deleted.
* Audit records should remain immutable.
* Users cannot access data outside their organization.
* Permissions must be checked on every protected backend operation.

Do not implement business rules only in the UI.

---

# 56. DATA INTEGRITY

Use:

* Foreign keys
* Unique constraints
* Transactions
* Referential integrity
* Proper cascading rules
* Soft deletes where appropriate

Do not create orphan records.

---

# 57. CONFIGURATION

Create a Settings module for configurable values such as:

```text
Company information
Maintenance priorities
Work-order statuses
Asset categories
Maintenance types
Notification preferences
Numbering formats
Currency
Time zone
Date format
Inventory settings
Approval settings
```

Avoid hardcoding business configuration.

---

# 58. NUMBERING SYSTEM

Generate unique human-readable identifiers.

Examples:

```text
Asset:
AST-000001

Work Order:
WO-2026-000001

Maintenance Request:
MR-2026-000001

Purchase Request:
PR-2026-000001

Purchase Order:
PO-2026-000001
```

Make numbering configurable where practical.

---

# 59. TIMEZONE / DATE HANDLING

Design the backend to store timestamps consistently.

Support organization-level timezone configuration.

The frontend should display dates/times according to the appropriate organization/user timezone.

Avoid inconsistent date calculations between frontend and backend.

---

# 60. API DOCUMENTATION

Create complete API documentation.

Use OpenAPI/Swagger or an equivalent solution.

Document:

* Authentication
* Endpoints
* Request bodies
* Responses
* Validation
* Permissions
* Error responses

---

# 61. DATABASE DOCUMENTATION

Provide an ERD/database documentation showing relationships between major entities.

Document important relationships such as:

```text
Organization
    ↓
Users
    ↓
Roles
    ↓
Permissions

Organization
    ↓
Locations
    ↓
Assets
    ↓
Work Orders
    ↓
Tasks
    ↓
Parts
```

---

# 62. TESTING

Create meaningful automated tests.

Backend tests must cover:

* Authentication
* Authorization
* Users
* Assets
* Maintenance requests
* Work orders
* Preventive maintenance
* Inventory
* Procurement
* Notifications
* Audit logs
* Multi-tenant isolation

Test important business rules.

Test API endpoints.

Test database transactions.

Frontend tests should cover critical workflows.

---

# 63. SEED DATA

Create seeders for development/demo environments.

Include:

* Default roles
* Permissions
* Admin user
* Sample organization
* Departments
* Locations
* Assets
* Technicians
* Parts
* Vendors
* Maintenance schedules
* Work orders

Clearly document demo credentials.

Do not use demo credentials in production.

---

# 64. LOGGING

Implement structured application logging.

Log:

* Server errors
* Authentication events
* Important business events
* WebSocket errors
* Background-job errors

Do not log:

* Passwords
* JWT secrets
* Sensitive tokens
* Private information unnecessarily

---

# 65. PERFORMANCE

The system must be designed for production scale.

Use:

* Database indexes
* Pagination
* Efficient Sequelize queries
* Eager loading only when needed
* Avoid N+1 queries
* Caching where useful
* Background processing
* WebSocket room targeting
* Optimized file handling

Do not retrieve unnecessary columns or records.

---

# 66. FRONTEND STATE / API ARCHITECTURE

Create a clean API client layer.

Do not scatter raw `fetch()` calls throughout components.

Centralize:

```text
API client
Authentication
Token refresh
Error handling
API types
WebSocket connection
Notifications
```

Create reusable hooks/services for major modules.

---

# 67. RESPONSIVE MOBILE EXPERIENCE

The application must remain usable on mobile devices.

Technicians frequently work away from desks.

Mobile users must be able to:

```text
View assigned work orders
Start work
Complete tasks
Complete checklists
Add comments
Upload photos
Upload videos
Consume parts
Record meter readings
Update status
Scan QR codes
```

---

# 68. MEDIA PREVIEW

Uploaded images should support previews.

Support appropriate previews/download actions for:

```text
Images
PDFs
Videos
Documents
```

Use secure access control.

---

# 69. NOTIFICATION CENTER

Create a notification center showing:

```text
Unread
Read
All
```

Allow users to mark notifications as read.

Real-time notifications should arrive through WebSocket.

---

# 70. GLOBAL ACTIVITY TIMELINE

Where useful, show an activity timeline for:

* Assets
* Work orders
* Requests
* Purchase requests
* Inventory

This makes the system auditable and transparent.

---

# 71. ARCHIVING

Do not permanently delete important operational records unnecessarily.

Use archival/soft-delete strategies for:

* Assets
* Users
* Vendors
* Work orders
* Maintenance records

Historical records must remain usable for reporting.

---

# 72. DEPLOYMENT

Prepare the application for real company deployment.

Provide:

```text
Frontend deployment configuration
Backend deployment configuration
MySQL configuration
Environment variables
Production build scripts
Database migration process
Database seeding process
File upload configuration
WebSocket configuration
Reverse proxy configuration where appropriate
HTTPS configuration documentation
```

The application must work with:

```text
Development
Testing/Staging
Production
```

Use environment-specific configuration.

---

# 73. ENVIRONMENT VARIABLES

Create `.env.example` files.

Never commit real secrets.

Example:

```text
NODE_ENV=
PORT=

DATABASE_HOST=
DATABASE_PORT=
DATABASE_NAME=
DATABASE_USER=
DATABASE_PASSWORD=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

FRONTEND_URL=

UPLOAD_DIR=

WEBSOCKET_URL=
```

Add any other necessary environment variables.

---

# 74. DOCKER SUPPORT

Where practical, provide Docker configuration for:

```text
Frontend
Backend
MySQL
```

Create a development `docker-compose` configuration if appropriate.

Do not require Docker for basic local development unless necessary.

---

# 75. BACKUP / RECOVERY

Document production backup strategy.

At minimum explain:

* MySQL backup
* File/media backup
* Database restoration
* Disaster recovery
* Environment restoration

The system must not treat the database backup as sufficient if uploaded media is stored separately.

---

# 76. FINAL PROJECT STRUCTURE

Prefer a clean repository structure such as:

```text
cmms/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── lib/
│   └── ...
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── models/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── validators/
│   │   ├── websocket/
│   │   ├── jobs/
│   │   ├── reports/
│   │   └── utils/
│   └── ...
│
├── docs/
├── docker/
└── README.md
```

Adjust the structure if there is a technically superior approach, but maintain clear separation of concerns.

---

# 77. DEVELOPMENT METHODOLOGY

Do NOT attempt to blindly generate the entire application in one step.

Work incrementally.

Before coding:

1. Analyze the requirements.
2. Design the architecture.
3. Design the database.
4. Identify all entities and relationships.
5. Define API architecture.
6. Define authentication and RBAC.
7. Define WebSocket architecture.
8. Define frontend navigation and page structure.
9. Define core workflows.
10. Create an implementation plan.

Then implement in logical phases.

Recommended order:

```text
PHASE 1
Project architecture
Database foundation
Authentication
RBAC
Organization/tenant system

PHASE 2
Users
Departments
Locations
Assets
Asset hierarchy
QR codes

PHASE 3
Maintenance requests
Work orders
Assignments
Tasks
Comments
Attachments

PHASE 4
Preventive maintenance
Maintenance schedules
Checklists
Inspections
Meters

PHASE 5
Inventory
Parts
Stock transactions
Part consumption
Low-stock alerts

PHASE 6
Vendors
Procurement
Purchase requests
Purchase orders

PHASE 7
Costs
Downtime
Root cause analysis
Asset history

PHASE 8
WebSocket
Real-time notifications
Real-time comments
Real-time updates

PHASE 9
Dashboard
Reports
Analytics
Exports

PHASE 10
Audit logging
Security hardening
Testing
Performance optimization

PHASE 11
Deployment
Documentation
Backup/recovery
Production configuration
```

After every phase:

* Run the application.
* Run tests.
* Verify database migrations.
* Verify API endpoints.
* Verify frontend functionality.
* Fix errors before proceeding.

Do not leave broken functionality for later.

---

# 78. IMPORTANT CODING RULES

Follow these rules throughout development:

1. Do not use mock data for functionality that should use the database.
2. Do not hardcode users, assets, permissions, or business records.
3. Do not bypass authentication.
4. Do not trust frontend authorization.
5. Do not store passwords in plain text.
6. Do not expose secrets.
7. Do not use `sequelize.sync({ alter: true })` as the production migration strategy.
8. Do not create duplicated business logic.
9. Do not put complex business logic inside React components.
10. Do not put complex business logic inside Express controllers.
11. Do not create unvalidated endpoints.
12. Do not silently swallow errors.
13. Do not use fake API responses to make the UI appear functional.
14. Do not create pages that are not connected to the backend.
15. Do not implement security only on the frontend.
16. Do not allow cross-organization data access.
17. Do not allow unauthorized file access.
18. Do not allow inventory inconsistencies.
19. Use transactions for operations that modify multiple related records.
20. Preserve historical/audit information.

---

# 79. DEFINITION OF DONE

The system is NOT considered complete simply because the pages exist.

A module is complete only when:

```text
Database
    ↓
Migration
    ↓
Sequelize Model
    ↓
Validation
    ↓
Repository/Service
    ↓
Controller
    ↓
API Route
    ↓
Authorization
    ↓
Frontend API Integration
    ↓
Frontend UI
    ↓
Error Handling
    ↓
Loading States
    ↓
Empty States
    ↓
Notifications
    ↓
Audit Logging where applicable
    ↓
Testing
```

Everything must be connected end-to-end.

---

# 80. FINAL ACCEPTANCE CRITERIA

Before declaring the project complete, verify the following.

### Authentication

* User can log in.
* JWT authentication works.
* Refresh tokens work.
* Logout works.
* Password reset works.
* Unauthorized users cannot access protected endpoints.

### Authorization

* Roles work.
* Permissions work.
* Backend permissions are enforced.
* Users cannot access another organization's data.

### Assets

* Assets can be created.
* Assets can be updated.
* Assets can be archived.
* Asset history works.
* QR codes work.
* Asset documents work.

### Maintenance

* Requests work.
* Requests can become work orders.
* Work orders can be assigned.
* Technicians can execute work.
* Work orders support tasks/checklists.
* Work orders support parts and costs.
* Work-order lifecycle works.

### Preventive Maintenance

* Schedules work.
* Recurring maintenance works.
* Meter-based maintenance works.
* Due/overdue maintenance is detected.
* Work orders are generated correctly.

### Inventory

* Parts can be created.
* Stock can be received.
* Parts can be issued.
* Parts can be consumed by work orders.
* Stock levels update correctly.
* Transactions are recorded.
* Low-stock alerts work.

### Real-time

* WebSocket authentication works.
* Notifications are real-time.
* Work-order updates are real-time.
* Comments are real-time.
* Unauthorized users do not receive protected events.

### Reporting

* Reports use real database data.
* Filters work.
* Date ranges work.
* Export functionality works where implemented.

### Security

* Passwords are hashed.
* Secrets are environment-based.
* Rate limiting exists.
* File uploads are validated.
* Authorization is enforced server-side.
* Audit logs work.
* Sensitive data is protected.

### Production

* Production build succeeds.
* Database migrations work from a clean database.
* Seeders work in development.
* Environment configuration is documented.
* Deployment instructions are complete.
* Backup/recovery procedures are documented.

---

# 81. REQUIRED DOCUMENTATION

Provide a comprehensive `README.md` including:

```text
Project overview
Architecture
Technology stack
Prerequisites
Installation
Environment variables
Database setup
Migrations
Seeders
Development commands
Production build
Deployment
WebSocket configuration
File upload configuration
API documentation
Testing
Troubleshooting
Backup/recovery
Security considerations
```

Also provide:

```text
docs/
├── architecture.md
├── database.md
├── api.md
├── authentication.md
├── authorization.md
├── websocket.md
├── deployment.md
├── backup-recovery.md
└── workflows.md
```

---

# 82. MOST IMPORTANT INSTRUCTION

Build this as a **real enterprise CMMS**, not a simple CRUD application.

Think through the relationships between:

```text
Organizations
Users
Roles
Permissions
Departments
Locations
Assets
Asset hierarchy
Maintenance requests
Work orders
Preventive maintenance
Inspections
Technicians
Teams
Parts
Inventory
Vendors
Procurement
Costs
Downtime
Notifications
WebSockets
Audit logs
Reports
```

Every module must integrate with the others.

For example:

```text
Asset
   ↓
Maintenance Schedule
   ↓
Maintenance Due
   ↓
Work Order
   ↓
Technician Assignment
   ↓
Checklist
   ↓
Parts Used
   ↓
Inventory Transaction
   ↓
Labor + Parts Cost
   ↓
Asset Maintenance History
   ↓
Dashboard / Reports
   ↓
MTBF / MTTR / Reliability Analytics
```

This kind of end-to-end workflow is more important than simply creating individual pages.

Prioritize:

**correctness → security → data integrity → maintainability → usability → performance → visual polish.**

If a requirement is ambiguous, choose the architecture that is most scalable, secure, maintainable, and appropriate for a production enterprise CMMS.

Do not remove major functionality simply because it requires more implementation.

At the end of development, provide a clear summary of:

1. What was implemented.
2. Database entities created.
3. API endpoints created.
4. Frontend modules created.
5. WebSocket events created.
6. Security mechanisms implemented.
7. Tests created and their results.
8. Environment variables required.
9. Deployment procedure.
10. Any remaining limitations or recommended future improvements.

The final result must be a **fully integrated, production-ready CMMS capable of being deployed and used by a real company.**

This prompt is deliberately strict about **end-to-end integration**. The most important part is that the AI agent doesn't interpret "complete CMMS" as simply creating pages for Assets, Work Orders, Inventory, etc.; each module must actually interact with the others through the database, API, permissions, WebSockets, and business workflows.
