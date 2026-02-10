import { expect } from "chai";
import { calculateVolume } from "../public/app.js";

describe('Téglatest tesztelése ', () => {
    it('in: 1,2,3; out:6',() => {
        const actual = calculateVolume(1,2,3)
        const expected = 6
        expect(actual).equal(expected)
    })

    it('in: 2,3,4; out:24',() => {
        const actual = calculateVolume(2,3,4)
        const expected = 24
        expect(actual).equal(expected)
    })

    it('in: 3,4,5; out:60',() => {
        const actual = calculateVolume(3,4,5)
        const expected = 60
        expect(actual).equal(expected)
    })

        it('in: 30,35,40; out:42000',() => {
        const actual = calculateVolume(30,35,40)
        const expected = 42000
        expect(actual).equal(expected)
    })

        it('in: 128,98,47; out:589568',() => {
        const actual = calculateVolume(128,98,47)
        const expected = 589568
        expect(actual).equal(expected)
    })

    it('in: 0,98,47; out:0',() => {
        const actual = calculateVolume(0,98,47)
        const expected = 0
        expect(actual).equal(expected)
    })
})