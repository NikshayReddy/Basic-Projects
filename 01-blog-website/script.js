// Blog posts data with enhanced content
const blogPosts = [
    {
        id: 1,
        title: "The Future of Artificial Intelligence",
        content: "Artificial Intelligence is revolutionizing the way we live and work. From machine learning algorithms that can predict consumer behavior to neural networks that can recognize images with superhuman accuracy, AI is transforming every industry. In this comprehensive guide, we'll explore the latest developments in AI technology, including deep learning, natural language processing, and computer vision. We'll also discuss the ethical implications of AI and how businesses can leverage these technologies to stay competitive in the digital age. The future of AI holds immense promise, with applications ranging from autonomous vehicles to personalized medicine. As we continue to push the boundaries of what's possible with artificial intelligence, we must also consider the societal impact and ensure that these powerful technologies are developed and deployed responsibly.",
        excerpt: "Exploring the latest developments in AI technology and its impact on various industries...",
        date: "2024-01-15",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
        category: "Technology",
        author: "John Smith",
        readTime: "8 min read",
        likes: 245,
        isFeatured: true,
        tags: ["AI", "Machine Learning", "Technology", "Future"]
    },
    {
        id: 2,
        title: "Web Development Trends in 2024",
        content: "The web development landscape is constantly evolving, and 2024 brings exciting new trends and technologies. Progressive Web Apps (PWAs) are becoming more sophisticated, offering native app-like experiences through web browsers. Server-side rendering with frameworks like Next.js and Nuxt.js is gaining popularity for improved performance and SEO. The rise of headless CMS solutions is giving developers more flexibility in content management. WebAssembly is opening new possibilities for high-performance web applications. CSS Grid and Flexbox have matured, making complex layouts easier to implement. The JAMstack architecture continues to grow, emphasizing security, performance, and developer experience. Accessibility is becoming a priority, with new tools and guidelines helping developers create inclusive web experiences. As we move forward, the focus on user experience, performance optimization, and sustainable web development practices will shape the future of the web.",
        excerpt: "Discover the latest trends shaping web development in 2024, from PWAs to WebAssembly...",
        date: "2024-01-10",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop",
        category: "Web Development",
        author: "Sarah Johnson",
        readTime: "6 min read",
        likes: 189,
        isFeatured: false,
        tags: ["Web Development", "PWA", "JavaScript", "Trends"]
    },
    {
        id: 3,
        title: "Cybersecurity Best Practices for 2024",
        content: "In an increasingly connected world, cybersecurity has never been more critical. The threat landscape continues to evolve, with cybercriminals employing sophisticated techniques to breach security systems. This comprehensive guide covers essential cybersecurity practices for individuals and organizations. We'll explore the importance of multi-factor authentication, regular software updates, and employee training programs. The rise of remote work has introduced new security challenges, requiring robust VPN solutions and endpoint protection. Cloud security has become paramount as more businesses migrate to cloud platforms. We'll discuss zero-trust security models, which assume no implicit trust and verify every transaction. Incident response planning is crucial for minimizing damage when breaches occur. Privacy regulations like GDPR and CCPA are shaping how organizations handle personal data. As artificial intelligence becomes more prevalent in cybersecurity, we'll examine how AI can both enhance security measures and create new vulnerabilities.",
        excerpt: "Essential cybersecurity practices to protect your digital assets in today's threat landscape...",
        date: "2024-01-05",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&h=300&fit=crop",
        category: "Security",
        author: "Mike Chen",
        readTime: "10 min read",
        likes: 312,
        isFeatured: true,
        tags: ["Cybersecurity", "Privacy", "Security", "Best Practices"]
    },
    {
        id: 4,
        title: "Cloud Computing Revolution: AWS vs Azure vs Google Cloud",
        content: "The cloud computing landscape has transformed how businesses operate, offering unprecedented scalability, flexibility, and cost-effectiveness. In this detailed comparison, we examine the three major cloud providers: Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP). Each platform offers unique strengths and capabilities that cater to different business needs. AWS leads in market share and service breadth, offering over 200 services ranging from basic compute and storage to advanced AI and machine learning tools. Azure excels in hybrid cloud solutions and seamless integration with Microsoft's ecosystem, making it ideal for enterprises already invested in Microsoft technologies. Google Cloud stands out with its data analytics and machine learning capabilities, leveraging Google's expertise in these areas. We'll explore pricing models, performance benchmarks, security features, and the learning curve associated with each platform. Whether you're a startup looking to scale or an enterprise planning digital transformation, understanding these platforms is crucial for making informed decisions about your cloud strategy.",
        excerpt: "A comprehensive comparison of the top three cloud platforms and their unique offerings...",
        date: "2024-01-20",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop",
        category: "Cloud Computing",
        author: "Emily Rodriguez",
        readTime: "12 min read",
        likes: 156,
        isFeatured: false,
        tags: ["Cloud Computing", "AWS", "Azure", "Google Cloud"]
    },
    {
        id: 5,
        title: "The Rise of Quantum Computing: What Developers Need to Know",
        content: "Quantum computing represents a paradigm shift in computational power, promising to solve problems that are intractable for classical computers. Unlike traditional bits that exist in states of 0 or 1, quantum bits (qubits) can exist in superposition, allowing quantum computers to process vast amounts of information simultaneously. This revolutionary technology has the potential to transform fields such as cryptography, drug discovery, financial modeling, and artificial intelligence. Major tech companies like IBM, Google, and Microsoft are investing heavily in quantum research, with Google claiming quantum supremacy in 2019. However, quantum computing also poses significant challenges, particularly in cybersecurity, as it could potentially break current encryption methods. For developers, understanding quantum algorithms and programming languages like Qiskit and Q# will become increasingly important. We'll explore the current state of quantum hardware, the challenges of quantum error correction, and practical applications that are emerging today. While widespread quantum computing adoption is still years away, the groundwork being laid today will shape the future of technology.",
        excerpt: "Understanding the revolutionary potential of quantum computing and its implications for developers...",
        date: "2024-01-25",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500&h=300&fit=crop",
        category: "Quantum Computing",
        author: "Dr. James Wilson",
        readTime: "15 min read",
        likes: 89,
        isFeatured: true,
        tags: ["Quantum Computing", "Future Tech", "Programming", "Innovation"]
    },
    {
        id: 6,
        title: "Mobile App Development: Native vs Cross-Platform in 2024",
        content: "The mobile app development landscape continues to evolve, with developers facing the crucial decision between native and cross-platform development approaches. Native development, using Swift for iOS and Kotlin/Java for Android, offers optimal performance and access to platform-specific features. However, it requires maintaining separate codebases and specialized teams. Cross-platform frameworks like React Native, Flutter, and Xamarin promise code reusability and faster development cycles. Flutter, backed by Google, has gained significant traction with its widget-based architecture and excellent performance. React Native, developed by Facebook, leverages JavaScript and React knowledge, making it accessible to web developers. Each approach has trade-offs in terms of performance, development speed, maintenance, and user experience. We'll analyze real-world case studies, performance benchmarks, and developer productivity metrics to help you make informed decisions. The choice between native and cross-platform development depends on factors such as target audience, budget, timeline, and long-term maintenance considerations.",
        excerpt: "Comparing native and cross-platform mobile development approaches for modern app development...",
        date: "2024-01-30",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=300&fit=crop",
        category: "Mobile Development",
        author: "Alex Thompson",
        readTime: "9 min read",
        likes: 203,
        isFeatured: false,
        tags: ["Mobile Development", "React Native", "Flutter", "Native Apps"]
    },
    {
        id: 7,
        title: "Blockchain Beyond Cryptocurrency: Real-World Applications",
        content: "While blockchain technology gained prominence through cryptocurrencies like Bitcoin and Ethereum, its potential extends far beyond digital currencies. Blockchain's core principles of decentralization, immutability, and transparency make it valuable for numerous industries and use cases. Supply chain management benefits from blockchain's ability to provide end-to-end traceability, helping companies verify product authenticity and ethical sourcing. Healthcare organizations are exploring blockchain for secure patient data sharing and drug traceability. The real estate industry is experimenting with blockchain-based property records and smart contracts for automated transactions. Digital identity management using blockchain could eliminate the need for centralized authorities while giving users control over their personal data. Voting systems built on blockchain promise increased transparency and reduced fraud in democratic processes. We'll examine successful implementations, technical challenges, and the regulatory landscape surrounding blockchain adoption. Understanding these applications is crucial for developers and businesses looking to leverage blockchain's transformative potential beyond the financial sector.",
        excerpt: "Exploring innovative blockchain applications beyond cryptocurrency in various industries...",
        date: "2024-02-02",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop",
        category: "Blockchain",
        author: "Maria Garcia",
        readTime: "11 min read",
        likes: 134,
        isFeatured: false,
        tags: ["Blockchain", "Cryptocurrency", "Innovation", "Technology"]
    },
    {
        id: 8,
        title: "DevOps Culture: Transforming Software Development Teams",
        content: "DevOps represents more than just a set of tools and practices; it's a cultural transformation that breaks down silos between development and operations teams. This methodology emphasizes collaboration, automation, and continuous improvement throughout the software development lifecycle. Key principles include continuous integration and continuous deployment (CI/CD), infrastructure as code, monitoring and logging, and rapid feedback loops. Popular DevOps tools like Docker, Kubernetes, Jenkins, and Terraform have become essential for modern software delivery. The benefits of DevOps adoption include faster time-to-market, improved software quality, enhanced collaboration, and increased deployment frequency. However, successful DevOps implementation requires organizational change management, skill development, and leadership support. We'll explore best practices for DevOps transformation, common pitfalls to avoid, and metrics for measuring success. Case studies from companies like Netflix, Amazon, and Google demonstrate how DevOps practices enable rapid innovation and reliable service delivery at scale. Understanding DevOps principles is essential for any organization looking to compete in today's fast-paced digital landscape.",
        excerpt: "How DevOps culture is revolutionizing software development and delivery processes...",
        date: "2024-02-05",
        image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=500&h=300&fit=crop",
        category: "DevOps",
        author: "Robert Kim",
        readTime: "7 min read",
        likes: 178,
        isFeatured: false,
        tags: ["DevOps", "CI/CD", "Automation", "Culture"]
    }
];

// Categories data
const categories = [
    { name: "Technology", icon: "💻", count: 3, color: "#3498db" },
    { name: "Web Development", icon: "🌐", count: 2, color: "#e74c3c" },
    { name: "Security", icon: "🔒", count: 1, color: "#f39c12" },
    { name: "Cloud Computing", icon: "☁️", count: 1, color: "#9b59b6" },
    { name: "Mobile Development", icon: "📱", count: 1, color: "#1abc9c" },
    { name: "DevOps", icon: "⚙️", count: 1, color: "#34495e" },
    { name: "Blockchain", icon: "⛓️", count: 1, color: "#e67e22" },
    { name: "Quantum Computing", icon: "🔬", count: 1, color: "#2ecc71" }
];

// Comments storage
let comments = {};

// DOM elements
const postsGrid = document.getElementById('postsGrid');
const postModal = document.getElementById('postModal');
const postDetail = document.getElementById('postDetail');
const commentsList = document.getElementById('commentsList');
const commentForm = document.getElementById('commentForm');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const closeModal = document.querySelector('.close');

// Initialize the blog
document.addEventListener('DOMContentLoaded', function() {
    showLoadingScreen();
    setTimeout(() => {
        hideLoadingScreen();
        displayPosts(blogPosts);
        displayCategories();
        displayFeaturedPosts();
        setupEventListeners();
        loadCommentsFromStorage();
        setupScrollEffects();
    }, 2000);
});

// Loading screen functions
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'flex';
    }
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

// Display categories
function displayCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = '';
    
    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.style.background = `linear-gradient(135deg, ${category.color}, ${adjustColor(category.color, -20)})`;
        
        categoryCard.innerHTML = `
            <div class="category-icon">${category.icon}</div>
            <div class="category-name">${category.name}</div>
            <div class="category-count">${category.count} articles</div>
        `;
        
        categoryCard.addEventListener('click', () => {
            filterByCategory(category.name);
        });
        
        categoriesGrid.appendChild(categoryCard);
    });
}

// Display featured posts
function displayFeaturedPosts() {
    const featuredContainer = document.getElementById('featuredPosts');
    if (!featuredContainer) return;
    
    const featuredPosts = blogPosts.filter(post => post.isFeatured);
    
    if (featuredPosts.length === 0) return;
    
    const mainFeatured = featuredPosts[0];
    const sidebarFeatured = featuredPosts.slice(1, 4);
    
    featuredContainer.innerHTML = `
        <div class="featured-main" onclick="openPost(blogPosts.find(p => p.id === ${mainFeatured.id}))">
            <img src="${mainFeatured.image}" alt="${mainFeatured.title}">
            <div class="featured-overlay">
                <h3>${mainFeatured.title}</h3>
                <p>${mainFeatured.excerpt}</p>
                <div style="margin-top: 1rem;">
                    <span style="background: rgba(255,255,255,0.2); padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.8rem;">
                        ${mainFeatured.category}
                    </span>
                    <span style="margin-left: 1rem; opacity: 0.8;">
                        ${mainFeatured.readTime}
                    </span>
                </div>
            </div>
        </div>
        <div class="featured-sidebar">
            ${sidebarFeatured.map(post => `
                <div class="featured-small" onclick="openPost(blogPosts.find(p => p.id === ${post.id}))">
                    <img src="${post.image}" alt="${post.title}">
                    <div class="featured-small-content">
                        <h4 style="font-size: 0.9rem; margin-bottom: 0.5rem;">${post.title}</h4>
                        <div style="font-size: 0.8rem; color: #666;">
                            ${post.readTime} • ${post.likes} likes
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Display blog posts
function displayPosts(posts) {
    if (!postsGrid) return;
    
    postsGrid.innerHTML = '';
    
    posts.forEach(post => {
        const postCard = createPostCard(post);
        postsGrid.appendChild(postCard);
    });
}

// Enhanced post card creation
function createPostCard(post) {
    const postCard = document.createElement('div');
    postCard.className = 'post-card';
    postCard.onclick = () => openPost(post);
    
    postCard.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="post-image">
        <div class="post-content">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span class="post-category">${post.category}</span>
                <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; color: #666;">
                    <i class="fas fa-heart"></i> ${post.likes}
                </div>
            </div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-date">${formatDate(post.date)} • By ${post.author} • ${post.readTime}</p>
            <p class="post-excerpt">${post.excerpt}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.3rem; margin-top: 1rem;">
                ${post.tags.map(tag => `
                    <span style="background: #f8f9fa; color: #666; padding: 0.2rem 0.5rem; border-radius: 10px; font-size: 0.7rem;">
                        #${tag}
                    </span>
                `).join('')}
            </div>
        </div>
    `;
    
    return postCard;
}

// Enhanced open post function
function openPost(post) {
    if (!postDetail || !postModal) return;
    
    postDetail.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="post-detail-image">
        <h2 class="post-detail-title">${post.title}</h2>
        <div class="post-detail-meta">
            <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
            <span><i class="fas fa-user"></i> ${post.author}</span>
            <span><i class="fas fa-clock"></i> ${post.readTime}</span>
            <span><i class="fas fa-tag"></i> ${post.category}</span>
        </div>
        <div class="post-detail-content">${post.content}</div>
        <div style="margin-top: 2rem;">
            <strong>Tags:</strong>
            ${post.tags.map(tag => `
                <span style="background: #f8f9fa; color: #666; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.8rem; margin: 0 0.3rem;">
                    #${tag}
                </span>
            `).join('')}
        </div>
    `;
    
    // Update like count if elements exist
    const likeCountElement = document.getElementById('likeCount');
    if (likeCountElement) {
        likeCountElement.textContent = post.likes;
    }
    
    displayComments(post.id);
    postModal.style.display = 'block';
    
    // Set current post ID for comment form
    if (commentForm) {
        commentForm.dataset.postId = post.id;
    }
}

// Display comments for a post
function displayComments(postId) {
    if (!commentsList) return;
    
    const postComments = comments[postId] || [];
    commentsList.innerHTML = '';
    
    postComments.forEach(comment => {
        const commentElement = document.createElement('div');
        commentElement.className = 'comment';
        commentElement.innerHTML = `
            <div class="comment-author">${comment.author}</div>
            <div class="comment-text">${comment.text}</div>
        `;
        commentsList.appendChild(commentElement);
    });
    
    // Update comments count
    const commentsCountElement = document.getElementById('commentsCount');
    if (commentsCountElement) {
        commentsCountElement.textContent = postComments.length;
    }
}

// Add new comment
function addComment(postId, author, text) {
    if (!comments[postId]) {
        comments[postId] = [];
    }
    
    comments[postId].push({
        author: author,
        text: text,
        date: new Date().toISOString()
    });
    
    saveCommentsToStorage();
    displayComments(postId);
}

// Filter by category
function filterByCategory(categoryName) {
    const filteredPosts = blogPosts.filter(post => post.category === categoryName);
    displayPosts(filteredPosts);
    
    // Scroll to posts section
    const postsSection = document.getElementById('posts');
    if (postsSection) {
        postsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Update section title
    const sectionTitle = document.querySelector('.posts-section h2');
    if (sectionTitle) {
        sectionTitle.textContent = `${categoryName} Articles (${filteredPosts.length})`;
    }
}

// Enhanced search functionality
function searchPosts() {
    if (!searchInput) return;
    
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        displayPosts(blogPosts);
        const sectionTitle = document.querySelector('.posts-section h2');
        if (sectionTitle) {
            sectionTitle.textContent = 'Latest Posts';
        }
        return;
    }
    
    const filteredPosts = blogPosts.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
    );
    
    displayPosts(filteredPosts);
    const sectionTitle = document.querySelector('.posts-section h2');
    if (sectionTitle) {
        sectionTitle.textContent = `Search Results for "${query}" (${filteredPosts.length})`;
    }
}

// Setup scroll effects
function setupScrollEffects() {
    const backToTop = document.getElementById('backToTop');
    const navbar = document.querySelector('.navbar');
    
    if (!backToTop || !navbar) return;
    
    window.addEventListener('scroll', () => {
        // Back to top button
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        
        // Navbar background on scroll
        if (window.pageYOffset > 100) {
            navbar.style.background = 'rgba(44, 62, 80, 0.98)';
        } else {
            navbar.style.background = 'rgba(44, 62, 80, 0.95)';
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            showNotification('Thank you for subscribing! 📧', 'success');
            e.target.reset();
        });
    }
    
    // View controls
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    
    if (gridViewBtn) {
        gridViewBtn.addEventListener('click', () => setView('grid'));
    }
    
    if (listViewBtn) {
        listViewBtn.addEventListener('click', () => setView('list'));
    }
    
    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            showNotification('All posts loaded! 📚', 'info');
        });
    }
    
    // Post actions in modal
    const likeBtn = document.getElementById('likeBtn');
    if (likeBtn) {
        likeBtn.addEventListener('click', () => {
            const currentPost = getCurrentPost();
            if (currentPost) {
                currentPost.likes++;
                const likeCountElement = document.getElementById('likeCount');
                if (likeCountElement) {
                    likeCountElement.textContent = currentPost.likes;
                }
                showNotification('Post liked! ❤️', 'success');
            }
        });
    }
    
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            const currentPost = getCurrentPost();
            if (currentPost && navigator.share) {
                navigator.share({
                    title: currentPost.title,
                    text: currentPost.excerpt,
                    url: window.location.href
                });
            } else {
                showNotification('Link copied to clipboard! 📋', 'success');
            }
        });
    }
    
    const bookmarkBtn = document.getElementById('bookmarkBtn');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', () => {
            showNotification('Post bookmarked! 🔖', 'success');
        });
    }
    
    // Close modal
    if (closeModal) {
        closeModal.onclick = () => {
            if (postModal) {
                postModal.style.display = 'none';
            }
        };
    }
    
    // Close modal when clicking outside
    window.onclick = (event) => {
        if (event.target === postModal) {
            postModal.style.display = 'none';
        }
    };
    
    // Comment form submission
    if (commentForm) {
        commentForm.onsubmit = (e) => {
            e.preventDefault();
            
            const postId = parseInt(commentForm.dataset.postId);
            const author = document.getElementById('commenterName').value.trim();
            const text = document.getElementById('commentText').value.trim();
            
            if (author && text) {
                addComment(postId, author, text);
                commentForm.reset();
                showNotification('Comment added successfully! 💬', 'success');
            }
        };
    }
    
    // Search functionality
    if (searchBtn) {
        searchBtn.onclick = searchPosts;
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchPosts();
            }
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            
            // Close mobile menu
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        };
    });
}

// Utility functions
function adjustColor(color, amount) {
    const usePound = color[0] === "#";
    const col = usePound ? color.slice(1) : color;
    const num = parseInt(col, 16);
    let r = (num >> 16) + amount;
    let g = (num >> 8 & 0x00FF) + amount;
    let b = (num & 0x0000FF) + amount;
    r = r > 255 ? 255 : r < 0 ? 0 : r;
    g = g > 255 ? 255 : g < 0 ? 0 : g;
    b = b > 255 ? 255 : b < 0 ? 0 : b;
    return (usePound ? "#" : "") + (r << 16 | g << 8 | b).toString(16).padStart(6, '0');
}

function setView(viewType) {
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    
    if (gridBtn && listBtn && postsGrid) {
        if (viewType === 'grid') {
            gridBtn.classList.add('active');
            listBtn.classList.remove('active');
            postsGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(350px, 1fr))';
        } else {
            listBtn.classList.add('active');
            gridBtn.classList.remove('active');
            postsGrid.style.gridTemplateColumns = '1fr';
        }
    }
}

function getCurrentPost() {
    if (!commentForm) return null;
    const postId = parseInt(commentForm.dataset.postId);
    return blogPosts.find(post => post.id === postId);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Save comments to localStorage
function saveCommentsToStorage() {
    localStorage.setItem('blogComments', JSON.stringify(comments));
}

// Load comments from localStorage
function loadCommentsFromStorage() {
    const savedComments = localStorage.getItem('blogComments');
    if (savedComments) {
        comments = JSON.parse(savedComments);
    }
}

// Social sharing functionality
function sharePost(platform, post) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);