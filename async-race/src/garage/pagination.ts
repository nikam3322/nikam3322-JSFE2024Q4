let currentPage = 1;



import { getCars, getTotalPages } from "./get-cars";


//event Listeners for PREV and NEXT buttnos

export function updatePagination() {
    const totalPages = getTotalPages();
    const prevBtn = document.getElementById('prev-btn') as HTMLButtonElement;
    const nextBtn = document.getElementById('next-btn') as HTMLButtonElement;

    currentPage === 1 ? prevBtn.disabled = true : prevBtn.disabled = false;
    currentPage === totalPages ? nextBtn.disabled = true: nextBtn.disabled = false;
}


document.getElementById('prev-btn')?.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage -= 1;
        getCars(currentPage);
        updatePagination();
    }
})

document.getElementById('next-btn')?.addEventListener('click', () => {
    const totalPages = getTotalPages();
    if (currentPage < totalPages) {
        currentPage += 1;
        getCars(currentPage);
        updatePagination()
    }
})

