async function fetchData() {
  try {
    let apiURL = "https://jsonplaceholder.typicode.com/users";
    let response = await fetch(apiURL);
    let data = await response.json();

    let tableBody = document.getElementById("tableBody");
    let loading = document.getElementById("loading");
    let userCount = document.getElementById("userCount");
    let totalUsers = document.getElementById("totalUsers");

    loading.style.display = "none";
    userCount.textContent = `${data.length} users`;
    totalUsers.textContent = data.length;

    data.forEach((user, index) => {
      let row = document.createElement("tr");
      row.className = "hover:bg-gray-50 transition-colors duration-200";

      row.style.animation = `fadeInUp 0.5s ease-out ${index * 0.05}s both`;

      row.innerHTML = `
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center">
              <div class="flex-shrink-0 h-8 w-8 bg-gradient-to-r from-fuchsia-400 to-violet-400 rounded-full flex items-center justify-center text-center">
              <span class="text-md font-bold text-white">${
                user?.id ?? "N/A"
              }</span>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center">
            <div class="flex-shrink-0 h-10 w-10">
              <div class="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                <span class="text-sm font-semibold text-white">${
                  user?.name ? user.name.charAt(0) : "?"
                }</span>
              </div>
            </div>
            <div class="ml-4">
              <div class="text-sm font-medium text-gray-900">${
                user?.name ?? "N/A"
              }</div>
              <div class="text-sm text-gray-500">@${
                user?.username?.toLowerCase() ?? "unknown"
              }</div>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center">
            <i class="fas fa-envelope text-gray-400 mr-2"></i>
            <div>
              <div class="text-sm text-gray-900">${user?.email ?? "N/A"}</div>
              <div class="text-xs text-gray-500">Primary</div>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center">
            <i class="fas fa-map-marker-alt text-gray-400 mr-2"></i>
            <div>
              <div class="text-sm text-gray-900">${
                user?.address?.city ?? "N/A"
              }</div>
              <div class="text-xs text-gray-500">${
                user?.address?.zipcode ?? ""
              }</div>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center">
            <i class="fas fa-phone text-gray-400 mr-2"></i>
            <div>
              <div class="text-sm text-gray-900">${user?.phone ?? "N/A"}</div>
              <div class="text-xs text-gray-500">Mobile</div>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center">
            <i class="fas fa-building text-gray-400 mr-2"></i>
            <div>
              <div class="text-sm font-medium text-gray-900">${
                user?.company?.name ?? "N/A"
              }</div>
              <div class="text-xs text-gray-500">${
                user?.company?.catchPhrase ?? ""
              }</div>
            </div>
          </div>
        </td>
      `;

      tableBody.appendChild(row);
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  } catch (error) {
    console.error("There was a problem with the fetch operation:", error);
    let loading = document.getElementById("loading");
    loading.innerHTML = `
      <div class="text-center py-12">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
          <i class="fas fa-exclamation-triangle text-red-600 text-xl"></i>
        </div>
        <p class="text-lg text-red-600 font-medium">Failed to load data</p>
        <p class="text-sm text-gray-500 mt-2">Please try refreshing the page</p>
        <button onclick="location.reload()" class="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
          <i class="fas fa-redo mr-2"></i>Try Again
        </button>
      </div>
    `;
  }
}

function addAnimations() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .animate-fadeInUp {
      animation: fadeInUp 0.5s ease-out;
    }
    
    /* Custom hover effects */
    .hover-scale:hover {
      transform: scale(1.02);
      transition: transform 0.2s ease-in-out;
    }
    
    /* Smooth scrolling for better UX */
    html {
      scroll-behavior: smooth;
    }
  `;
  document.head.appendChild(style);
}

document.addEventListener("DOMContentLoaded", function () {
  addAnimations();
  fetchData();
});
