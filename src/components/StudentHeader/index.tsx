import { Header, HeaderTitle } from '../../styles';

interface StudentHeaderProps {
  title: string;
}

/**
 * Компонент шапки страницы
 */
export const StudentHeader = ({ title }: StudentHeaderProps) => {
  return (
    <Header>
      <HeaderTitle>{title}</HeaderTitle>
    </Header>
  );
};
