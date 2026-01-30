export function NavBar() {
    return `

<!DOCTYPE html>
<html lang="es">

    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <div class="header-content">
            <div class="logo">
                <svg class="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 9H9V2H15V9H13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3 11V13H21V11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8 13L6 22H18L16 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="logo-text">RestorApp</span>
            </div>
            <nav class="nav">
                <a href="#" class="nav-link active">Menu</a>
                <a href="#" class="nav-link">My Orders</a>
                <a href="#" class="nav-link">Profile</a>
            </nav>
        </div>
    </header>
`}

