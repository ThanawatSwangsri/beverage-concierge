import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Clearing old data...')
    await prisma.drinkIngredient.deleteMany()
    await prisma.drinkMenu.deleteMany()
    await prisma.ingredient.deleteMany()

    console.log('Seeding Ingredients...')
    const ingEspresso = await prisma.ingredient.create({ data: { name: 'เอสเปรสโซ่', description: 'ช็อตกาแฟสกัดเข้มข้น', allergenNote: 'มีคาเฟอีน' } })
    const ingWater = await prisma.ingredient.create({ data: { name: 'น้ำ', description: 'น้ำเปล่าบริสุทธิ์' } })
    const ingMilk = await prisma.ingredient.create({ data: { name: 'นมสด', description: 'นมวัวสดแท้', allergenNote: 'แลคโตส' } })
    const ingCocoa = await prisma.ingredient.create({ data: { name: 'ผงโกโก้', description: 'ผงโกโก้แท้ 100%' } })
    const ingThaiTea = await prisma.ingredient.create({ data: { name: 'ชาไทย', description: 'ใบชาแดงหมักสูตรต้นตำรับไทย' } })
    const ingGreenTea = await prisma.ingredient.create({ data: { name: 'ผงมัทฉะ', description: 'ผงชาเขียวมัทฉะแท้' } })
    const ingCondMilk = await prisma.ingredient.create({ data: { name: 'นมข้น', description: 'นมข้นเพิ่มความหวานมัน', allergenNote: 'นมและน้ำตาล' } })
    const ingSyrup = await prisma.ingredient.create({ data: { name: 'น้ำเชื่อม', description: 'น้ำเชื่อมธรรมชาติ' } })
    const ingLime = await prisma.ingredient.create({ data: { name: 'มะนาว', description: 'น้ำมะนาวคั้นสด' } })
    const ingSoda = await prisma.ingredient.create({ data: { name: 'โซดา', description: 'น้ำโซดาเพิ่มความซ่า' } })
    const ingOrange = await prisma.ingredient.create({ data: { name: 'น้ำส้ม', description: 'น้ำส้มคั้นแท้ผสมเนื้อส้ม' } })
    const ingStrawberry = await prisma.ingredient.create({ data: { name: 'สตรอว์เบอร์รี', description: 'ผลสตรอว์เบอร์รีสดแช่แข็ง' } })
    const ingMixBerry = await prisma.ingredient.create({ data: { name: 'มิกซ์เบอร์รี่', description: 'เบอร์รี่รวมแช่แข็ง' } })
    const ingYuzu = await prisma.ingredient.create({ data: { name: 'ส้มยูซุ', description: 'น้ำส้มยูซุคั้นและพิวเร่' } })
    const ingBlueH = await prisma.ingredient.create({ data: { name: 'ไซรัปบลูฮาวาย', description: 'น้ำเชื่อมกลิ่นส้มบลูคูราเซา' } })
    const ingYogurt = await prisma.ingredient.create({ data: { name: 'โยเกิร์ต', description: 'โยเกิร์ตรสธรรมชาติ', allergenNote: 'นม' } })
    const ingCoconut = await prisma.ingredient.create({ data: { name: 'น้ำและเนื้อมะพร้าว', description: 'น้ำมะพร้าวอ่อนแท้พร้อมเนื้อ' } })
    const ingIce = await prisma.ingredient.create({ data: { name: 'น้ำแข็ง', description: 'น้ำแข็งเพิ่มความเย็น' } })

    console.log('Seeding Drink Menus...')

    // 1. อเมริกาโน่เย็น
    await prisma.drinkMenu.create({
        data: {
            name: 'อเมริกาโน่เย็น', category: 'Coffee', ingredients: {
                create: [
                    { ingredientId: ingEspresso.id, amountNote: '2 ช็อต' }, { ingredientId: ingWater.id, amountNote: '120ml' }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 2. ลาเต้เย็น
    await prisma.drinkMenu.create({
        data: {
            name: 'ลาเต้เย็น', category: 'Coffee', ingredients: {
                create: [
                    { ingredientId: ingEspresso.id, amountNote: '1 ช็อต' }, { ingredientId: ingMilk.id, amountNote: '150ml' }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 3. มอคค่าเย็น
    await prisma.drinkMenu.create({
        data: {
            name: 'มอคค่าเย็น', category: 'Coffee', ingredients: {
                create: [
                    { ingredientId: ingEspresso.id, amountNote: '1 ช็อต' }, { ingredientId: ingCocoa.id, amountNote: '1 ช้อนโต๊ะ' }, { ingredientId: ingMilk.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 4. ชามะนาว
    await prisma.drinkMenu.create({
        data: {
            name: 'ชามะนาว', category: 'Tea', ingredients: {
                create: [
                    { ingredientId: ingThaiTea.id }, { ingredientId: ingLime.id, amountNote: '1 ลูก' }, { ingredientId: ingSyrup.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 5. ชานมเย็น
    await prisma.drinkMenu.create({
        data: {
            name: 'ชานมเย็น', category: 'Tea', ingredients: {
                create: [
                    { ingredientId: ingThaiTea.id, amountNote: '60ml' }, { ingredientId: ingCondMilk.id, amountNote: '30ml' }, { ingredientId: ingMilk.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 6. ชาเขียวมัทฉะลาเต้
    await prisma.drinkMenu.create({
        data: {
            name: 'ชาเขียวมัทฉะลาเต้', category: 'Tea', ingredients: {
                create: [
                    { ingredientId: ingGreenTea.id, amountNote: '2 ช้อนชา' }, { ingredientId: ingMilk.id, amountNote: '150ml' }, { ingredientId: ingSyrup.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 7. นมสดชมพู
    await prisma.drinkMenu.create({
        data: {
            name: 'นมสดชมพู', category: 'Milk', ingredients: {
                create: [
                    { ingredientId: ingMilk.id, amountNote: '150ml' }, { ingredientId: ingSyrup.id, amountNote: 'เฮลซ์บลูบอยสละ 30ml' }, { ingredientId: ingCondMilk.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 8. โกโก้เย็น
    await prisma.drinkMenu.create({
        data: {
            name: 'โกโก้เย็น', category: 'Milk', ingredients: {
                create: [
                    { ingredientId: ingCocoa.id, amountNote: '2 ช้อนโต๊ะ' }, { ingredientId: ingMilk.id, amountNote: '120ml' }, { ingredientId: ingCondMilk.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 9. สตรอว์เบอร์รีโซดา
    await prisma.drinkMenu.create({
        data: {
            name: 'สตรอว์เบอร์รีโซดา', category: 'Soda', ingredients: {
                create: [
                    { ingredientId: ingStrawberry.id, amountNote: 'พิวเร่ 40ml' }, { ingredientId: ingSoda.id, amountNote: '150ml' }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 10. ยูซุโซดา
    await prisma.drinkMenu.create({
        data: {
            name: 'ยูซุโซดา', category: 'Soda', ingredients: {
                create: [
                    { ingredientId: ingYuzu.id, amountNote: 'น้ำยูซุ 40ml' }, { ingredientId: ingSoda.id, amountNote: '150ml' }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 11. อิตาเลียนบลูโซดา
    await prisma.drinkMenu.create({
        data: {
            name: 'อิตาเลียนบลูโซดา', category: 'Soda', ingredients: {
                create: [
                    { ingredientId: ingBlueH.id, amountNote: '30ml' }, { ingredientId: ingLime.id, amountNote: 'หั่นซีก' }, { ingredientId: ingSoda.id, amountNote: '150ml' }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 12. มิกซ์เบอร์รี่สมูทตี้
    await prisma.drinkMenu.create({
        data: {
            name: 'มิกซ์เบอร์รี่สมูทตี้', category: 'Smoothie', ingredients: {
                create: [
                    { ingredientId: ingMixBerry.id, amountNote: '1 ถ้วย' }, { ingredientId: ingSyrup.id, amountNote: '30ml' }, { ingredientId: ingWater.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 13. สตรอว์เบอร์รีโยเกิร์ตสมูทตี้
    await prisma.drinkMenu.create({
        data: {
            name: 'สตรอว์เบอร์รีโยเกิร์ตสมูทตี้', category: 'Smoothie', ingredients: {
                create: [
                    { ingredientId: ingStrawberry.id, amountNote: 'ครึ่งถ้วย' }, { ingredientId: ingYogurt.id, amountNote: '1 ถ้วย' }, { ingredientId: ingSyrup.id }, { ingredientId: ingIce.id }
                ]
            }
        }
    })
    // 14. น้ำส้มคั้นสด
    await prisma.drinkMenu.create({
        data: {
            name: 'น้ำส้มคั้นสด', category: 'Juice', ingredients: {
                create: [
                    { ingredientId: ingOrange.id, amountNote: '3-4 ลูก' }, { ingredientId: ingIce.id, isOptional: true }
                ]
            }
        }
    })
    // 15. น้ำมะพร้าวอ่อน
    await prisma.drinkMenu.create({
        data: {
            name: 'น้ำมะพร้าวอ่อน', category: 'Juice', ingredients: {
                create: [
                    { ingredientId: ingCoconut.id, amountNote: '1 ลูก' }, { ingredientId: ingIce.id, isOptional: true }
                ]
            }
        }
    })

    console.log('Seeding completed successfully!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
