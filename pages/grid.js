const {expect} =  require("@playwright/test")


exports.verifyGridSorting = class verifyGridSorting {
    constructor(page) { 
        this.page = page;
        this.sortByIdBtn = getByText('ID UA');
        this.sortByUpravniOrgan = getByText('Upravni organ')
        this.sortByStZadeve = getByText('Št. zadeve')
        this.sortByPostopek = getByText('Postopek')
        this.sortByNaziv = getByText('Naziv')
        this.sortByDatumIzd = getByText('Datum izd.')
        this.sortByDatPrav = getByText('Dat. prav.')
    }

    async verifyButtonFunctionality () {
        await this.sortByIdBtn.click();
        await this.sortByUpravniOrgan.click();
        await this.sortByStZadeve.click();
        await this.sortByPostopek.click();
        await this.sortByNaziv.click();
        await this.sortByDatumIzd.click();
        await this.sortByDatPrav.click();       
    }
}