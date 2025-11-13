import Header from '../components/layouts/mainLayout/Header';
import AppRouter from '../routes/AppRouter';
import MessageManager, { globalMessageRef } from '../components/errorHandling/MessageManager';

function MainLayout() {
  return (
   <>
    <MessageManager ref={globalMessageRef} />
    <Header />
    <AppRouter />
   </>
  )
}

export default MainLayout;