import { useExerciseText } from '../exerciseLocale';

export default function Exercise() {
  const text = useExerciseText();
  return (
    <section aria-labelledby='contacts-title'>
      <h2 id='contacts-title'>{text('Team Contacts', '팀 연락처')}</h2>
      <button type='button'>{text('Add contact', '연락처 추가')}</button>

      <ul aria-label={text('Saved contacts', '저장된 연락처')}>
        <li>{text('No contacts yet.', '아직 저장된 연락처가 없습니다.')}</li>
      </ul>
    </section>
  );
}
