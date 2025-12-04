import styled from 'styled-components';

/**
 * Стили для страницы профиля
 */

export const Block = styled.div`
  display: flex;
  gap: 24px;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

export const AvatarBox = styled.div`
  flex-shrink: 0;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  background: #f0f0f0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const InfoCol = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const NameRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const FullName = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: #000;
`;

export const Badge = styled.span`
  display: inline-block;
  padding: 4px 12px;
  background: #f0f0f0;
  color: #666;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
`;

export const LinkRow = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #0066cc;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;

  &:hover {
    color: #0052a3;
  }

  svg {
    color: currentColor;
  }
`;

export const Groups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const GroupLine = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;

  .code {
    font-weight: 600;
    color: #000;
  }

  .muted {
    color: #666;
  }
`;

export const Dot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #ccc;
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

export const Btn = styled.button`
  padding: 8px 16px;
  background: #0066cc;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: #0052a3;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

export const Header = styled.header`
  padding: 16px 24px;
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
`;

export const HeaderTitle = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: #000;
`;
