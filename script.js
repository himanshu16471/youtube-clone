// HimuTube Clone - Full Functionality JavaScript

// Video data storage
const videoData = [
  {
    id: 1,
    title: "Beautiful Nature Documentary - Wild Animals in Their Habitat",
    channel: "Nature Channel",
    channelAvatar: "NC",
    views: "500K",
    date: "2 weeks ago",
    thumbnail: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    duration: "10:25",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "1.2M",
    description: "Experience the beauty of nature and wild animals in their natural habitat. This documentary showcases amazing wildlife footage from around the world.",
    likes: 1234,
    comments: 89
  },
  {
    id: 2,
    title: "Latest Tech Review 2024 - New Gadgets Unveiled",
    channel: "Tech Reviews",
    channelAvatar: "TR",
    views: "800K",
    date: "1 week ago",
    thumbnail: "https://images.unsplash.com/photo-1522199710521-72d69614c702",
    duration: "15:42",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "2.5M",
    description: "Check out the latest tech gadgets and reviews for 2024. We test and review the newest devices on the market.",
    likes: 2345,
    comments: 156
  },
  {
    id: 3,
    title: "JavaScript Tutorial for Beginners - Complete Course",
    channel: "Code Academy",
    channelAvatar: "CA",
    views: "1.2M",
    date: "3 days ago",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    duration: "22:15",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "3.8M",
    description: "Learn JavaScript from scratch with this comprehensive tutorial. Perfect for beginners who want to start coding.",
    likes: 5678,
    comments: 234
  },
  {
    id: 4,
    title: "Modern Web Design Trends 2024 - UI/UX Guide",
    channel: "Design Pro",
    channelAvatar: "DP",
    views: "900K",
    date: "5 days ago",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    duration: "8:30",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "1.5M",
    description: "Explore the latest web design trends and UI/UX best practices for 2024.",
    likes: 3456,
    comments: 178
  },
  {
    id: 5,
    title: "Delicious Pasta Recipe - Italian Cooking Tutorial",
    channel: "Chef's Kitchen",
    channelAvatar: "CK",
    views: "650K",
    date: "1 week ago",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    duration: "12:45",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "980K",
    description: "Learn how to make authentic Italian pasta from scratch. Step-by-step cooking tutorial.",
    likes: 2890,
    comments: 145
  },
  {
    id: 6,
    title: "Relaxing Music Mix - Study & Focus Playlist",
    channel: "Music Vibes",
    channelAvatar: "MV",
    views: "1.5M",
    date: "4 days ago",
    thumbnail: "https://images.unsplash.com/photo-1484704849700-f032a568e944",
    duration: "4:20",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "4.2M",
    description: "Perfect music for studying, focusing, or relaxing. Enjoy this calming playlist.",
    likes: 7890,
    comments: 567
  },
  {
    id: 7,
    title: "Best Gaming Setup 2024 - Ultimate Guide",
    channel: "Gaming Pro",
    channelAvatar: "GP",
    views: "2.1M",
    date: "1 day ago",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    duration: "18:30",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "5.5M",
    description: "The ultimate guide to building the perfect gaming setup in 2024. Hardware recommendations and tips.",
    likes: 9876,
    comments: 432
  },
  {
    id: 8,
    title: "Photography Tips for Beginners - Camera Settings",
    channel: "Photo Hub",
    channelAvatar: "PH",
    views: "750K",
    date: "6 days ago",
    thumbnail: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
    duration: "14:15",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "1.8M",
    description: "Learn photography basics and camera settings for beginners. Improve your photography skills.",
    likes: 4567,
    comments: 267
  },
  {
    id: 9,
    title: "Business Strategy Tips - Start Your Startup",
    channel: "Business School",
    channelAvatar: "BS",
    views: "950K",
    date: "3 days ago",
    thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
    duration: "20:00",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "2.3M",
    description: "Essential business strategy tips for starting your own startup. Expert advice and insights.",
    likes: 6789,
    comments: 345
  },
  {
    id: 10,
    title: "Top Travel Destinations 2024 - Must Visit Places",
    channel: "Travel World",
    channelAvatar: "TW",
    views: "1.8M",
    date: "2 days ago",
    thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f",
    duration: "12:30",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "3.1M",
    description: "Discover the top travel destinations you must visit in 2024. Beautiful places around the world.",
    likes: 11234,
    comments: 678
  },
  {
    id: 11,
    title: "Full Body Workout at Home - No Equipment Needed",
    channel: "Fitness Today",
    channelAvatar: "FT",
    views: "1.3M",
    date: "5 days ago",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    duration: "25:45",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "2.7M",
    description: "Complete full body workout you can do at home without any equipment. Stay fit and healthy.",
    likes: 8345,
    comments: 423
  },
  {
    id: 12,
    title: "Learn Python in 30 Minutes - Crash Course",
    channel: "Edu Channel",
    channelAvatar: "ED",
    views: "2.5M",
    date: "1 week ago",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    duration: "30:00",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscribers: "6.2M",
    description: "Learn Python programming in just 30 minutes. Perfect crash course for absolute beginners.",
    likes: 15678,
    comments: 890
  }
];

let currentPage = 'home'; // 'home' or 'watch'
let currentVideo = null;
let filteredVideos = [...videoData];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Sidebar toggle for mobile
  setupSidebar();
  
  // Logo click to go home
  setupLogoClick();
  
  // Search functionality
  setupSearch();
  
  // Navigation items
  setupNavigation();
  
  // Video cards
  setupVideoCards();
  
  // Like button
  setupLikeButton();
  
  // Initial render
  renderHomePage();
}

// Sidebar toggle functionality
function setupSidebar() {
  const menuIcon = document.querySelector('.menu-icon');
  const sidebarNav = document.querySelector('.sidebar-nav');
  
  if (menuIcon && sidebarNav) {
    menuIcon.addEventListener('click', function(e) {
      e.stopPropagation();
      sidebarNav.classList.toggle('active');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
      if (window.innerWidth <= 768) {
        if (sidebarNav.classList.contains('active')) {
          const isClickInsideSidebar = sidebarNav.contains(event.target);
          const isClickOnMenuIcon = menuIcon.contains(event.target);
          
          if (!isClickInsideSidebar && !isClickOnMenuIcon) {
            sidebarNav.classList.remove('active');
          }
        }
      }
    });
  }

  // Handle window resize
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && sidebarNav) {
      sidebarNav.classList.remove('active');
    }
  });
}

// Logo click to go home
function setupLogoClick() {
  const logo = document.getElementById('logo-home');
  if (logo) {
    logo.style.cursor = 'pointer';
    logo.addEventListener('click', function() {
      showHomePage();
    });
  }
}

// Search functionality
function setupSearch() {
  const searchInput = document.querySelector('.search-input');
  const searchButton = document.querySelector('.search-button');
  
  function performSearch() {
    if (!searchInput) return;
    const query = searchInput.value.trim().toLowerCase();
    
    if (query) {
      filteredVideos = videoData.filter(video => 
        video.title.toLowerCase().includes(query) ||
        video.channel.toLowerCase().includes(query)
      );
      
      showHomePage();
      renderVideos(filteredVideos);
    } else {
      filteredVideos = [...videoData];
      showHomePage();
      renderVideos(filteredVideos);
    }
  }

  if (searchInput && searchButton) {
    searchButton.addEventListener('click', function(e) {
      e.preventDefault();
      performSearch();
    });

    searchInput.addEventListener('keypress', function(event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        performSearch();
      }
    });
  }
}

// Navigation items
function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active from all
      navItems.forEach(nav => nav.classList.remove('active'));
      // Add active to clicked
      this.classList.add('active');
      
      // If clicking Home, show home page
      if (this.querySelector('span:last-child')?.textContent === 'Home') {
        showHomePage();
      }
    });
  });
}

// Video cards click handlers
function setupVideoCards() {
  // Will be set up dynamically when videos are rendered
}

// Like button
function setupLikeButton() {
  const likeBtn = document.getElementById('like-btn');
  if (likeBtn) {
    likeBtn.addEventListener('click', function() {
      if (currentVideo) {
        currentVideo.likes += 1;
        updateLikeCount();
      }
    });
  }
}

// Show home page
function showHomePage() {
  currentPage = 'home';
  const homeGrid = document.getElementById('home-videos-grid');
  const watchPage = document.querySelector('.video-watch-page');
  
  if (homeGrid) homeGrid.style.display = 'grid';
  if (watchPage) watchPage.style.display = 'none';
  
  // Stop any playing video
  const videoPlayer = document.getElementById('main-video-player');
  if (videoPlayer) {
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show watch page
function showWatchPage(video) {
  currentPage = 'watch';
  currentVideo = video;
  
  const homeGrid = document.getElementById('home-videos-grid');
  const watchPage = document.querySelector('.video-watch-page');
  
  if (homeGrid) homeGrid.style.display = 'none';
  if (watchPage) watchPage.style.display = 'flex';
  
  // Update video player
  updateWatchPage(video);
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update watch page with video data
function updateWatchPage(video) {
  // Update title
  const titleEl = document.getElementById('watch-video-title');
  if (titleEl) titleEl.textContent = video.title;
  
  // Update stats
  const statsEl = document.getElementById('watch-video-stats');
  if (statsEl) {
    statsEl.innerHTML = `<span class="views">${video.views} views</span><span class="dot">•</span><span class="date">${video.date}</span>`;
  }
  
  // Update channel info
  const channelAvatarEl = document.getElementById('watch-channel-avatar');
  if (channelAvatarEl) channelAvatarEl.textContent = video.channelAvatar;
  
  const channelNameEl = document.getElementById('watch-channel-name');
  if (channelNameEl) channelNameEl.textContent = video.channel;
  
  const channelSubsEl = document.getElementById('watch-channel-subs');
  if (channelSubsEl) channelSubsEl.textContent = `${video.subscribers} subscribers`;
  
  // Update description
  const descEl = document.getElementById('watch-video-description');
  if (descEl) {
    descEl.querySelector('p').textContent = video.description;
  }
  
  // Update video source
  const videoPlayer = document.getElementById('main-video-player');
  if (videoPlayer) {
    videoPlayer.src = video.videoUrl;
  }
  
  // Update comments count
  const commentCountEl = document.getElementById('comment-count');
  if (commentCountEl) commentCountEl.textContent = `${video.comments} Comments`;
  
  // Update like count
  updateLikeCount();
  
  // Render recommended videos
  renderRecommendedVideos(video.id);
}

// Update like count
function updateLikeCount() {
  const likeBtn = document.getElementById('like-btn');
  if (likeBtn && currentVideo) {
    const countEl = likeBtn.querySelector('span:last-child');
    if (countEl) {
      countEl.textContent = formatNumber(currentVideo.likes);
    }
  }
}

// Format number (e.g., 1234 -> "1.2K")
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

// Render home page
function renderHomePage() {
  renderVideos(filteredVideos);
}

// Render videos grid
function renderVideos(videos) {
  const videosGrid = document.getElementById('home-videos-grid');
  if (!videosGrid) return;
  
  videosGrid.innerHTML = '';
  
  videos.forEach(video => {
    const videoCard = createVideoCard(video);
    videosGrid.appendChild(videoCard);
  });
  
  // Setup click handlers for new cards
  setupVideoCards();
}

// Create video card element
function createVideoCard(video) {
  const card = document.createElement('div');
  card.className = 'video-card-grid';
  card.dataset.videoId = video.id;
  
  card.innerHTML = `
    <div class="thumbnail">
      <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
      <span class="duration">${video.duration}</span>
    </div>
    <div class="video-info-card">
      <div class="channel-avatar-small">${video.channelAvatar}</div>
      <div class="video-details">
        <h4 class="video-title-card">${video.title}</h4>
        <p class="channel-name-card">${video.channel}</p>
        <p class="video-stats">${video.views} views • ${video.date}</p>
      </div>
    </div>
  `;
  
  // Add click handler
  card.addEventListener('click', function() {
    showWatchPage(video);
  });
  
  return card;
}

// Render recommended videos
function renderRecommendedVideos(currentVideoId) {
  const recommendedContainer = document.getElementById('recommended-videos');
  if (!recommendedContainer) return;
  
  // Get other videos (exclude current)
  const recommended = videoData
    .filter(v => v.id !== currentVideoId)
    .slice(0, 5); // Show 5 recommended
  
  recommendedContainer.innerHTML = '';
  
  recommended.forEach(video => {
    const card = document.createElement('div');
    card.className = 'video-card';
    
    card.innerHTML = `
      <div class="thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
        <span class="duration">${video.duration}</span>
      </div>
      <div class="video-info-card">
        <h4 class="video-title-card">${video.title}</h4>
        <p class="channel-name-card">${video.channel}</p>
        <p class="video-stats">${video.views} views • ${video.date}</p>
      </div>
    `;
    
    card.addEventListener('click', function() {
      showWatchPage(video);
    });
    
    recommendedContainer.appendChild(card);
  });
}
