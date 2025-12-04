import { useState } from 'react';
import type { ProfileData } from '../../types';
import {
  Block,
  AvatarBox,
  InfoCol,
  NameRow,
  FullName,
  Badge,
  LinkRow,
  Groups,
  GroupLine,
  Dot,
  Actions,
  Btn,
} from '../../styles';
import { StudentHeader } from '../StudentHeader';
import { LinkIcon } from '../../icons/icons';

/**
 * Практика. Шаг 1 — Инициализация состояния профиля
 * Шаг 2 — Заглушка обработчика «Изменить пароль»
 * Шаг 3 — Разметка страницы профиля
 * Шаг 4 — Подключение иконки LinkIcon
 * Шаг 5 — Семантика ссылок соцсетей
 */
export const StudentProfilePage = () => {
  /**
   * Шаг 1: Инициализация состояния профиля
   * Задача: задать стартовые данные пользователя.
   */
  const [profile] = useState<ProfileData>({
    fullName: 'Ковалев Михаил',
    nick: 'код',
    avatarUrl:
      'https://images.unsplash.com/photo-1606335543042-57c525922933?q=80&w=640&auto=format&fit=facearea&facepad=3&h=640',
    social: { label: 'vk.com/id565257045', url: 'https://vk.com/id565257045' },
    groups: [
      { code: 'КБ3', course: '2 курс', track: 'Backend' },
      { code: 'КФ3', course: '2 курс', track: 'Frontend' },
    ],
  });

  /**
   * Шаг 2: Заглушка обработчика «Изменить пароль»
   * Задача: оставить обработчик, который позже откроет модальное окно.
   */
  function onChangePassword() {
    // TODO: открыть модальное окно смены пароля
    console.log('TODO: открыть модальное окно смены пароля');
  }

  /**
   * Шаг 3: Разметка страницы профиля
   * Задача: собрать страницу: заголовок, аватар, данные, группы, действия.
   */
  return (
    <>
      <StudentHeader title="Профиль" />

      <Block>
        <div>
          <AvatarBox>
            {profile.avatarUrl ? (
              <img src={profile.avatarUrl} alt={profile.fullName} />
            ) : null}
          </AvatarBox>
        </div>

        <InfoCol>
          <NameRow>
            <FullName>{profile.fullName}</FullName>
            {profile.nick && <Badge>{profile.nick}</Badge>}
          </NameRow>

          {/* Шаг 4 и 5: Подключение иконки LinkIcon и семантика ссылок соцсетей */}
          {profile.social && (
            <LinkRow
              href={profile.social.url}
              target="_blank"
              rel="noreferrer"
            >
              <LinkIcon />
              {profile.social.label}
            </LinkRow>
          )}

          <Groups>
            {profile.groups.map((g, i) => (
              <GroupLine key={`${g.code}-${i}`}>
                <span className="code">{g.code}</span>
                <Dot />
                <span className="muted">{g.course}</span>
                <Dot />
                <span className="muted">{g.track}</span>
              </GroupLine>
            ))}
          </Groups>

          <Actions>
            <Btn disabled>Поменять фото</Btn>
            <Btn onClick={onChangePassword}>Изменить пароль</Btn>
          </Actions>
        </InfoCol>
      </Block>
    </>
  );
};
