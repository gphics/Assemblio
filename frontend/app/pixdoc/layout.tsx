import NavBarComponent from '@/components/General/NavBarComponent'


function PixdocLayout({ children }: LayoutProps<"/">) {
    return <main className='h-screen flex flex-col transition-all duration-300'>
    
        <NavBarComponent pageTitle='pixdoc' />
        {children}
    </main>
}

export default PixdocLayout