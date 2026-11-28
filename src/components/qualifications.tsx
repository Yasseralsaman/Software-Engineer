import { languages, skills, training } from '@/lib/portfolio';

export function SkillList() {
  return (
    <dl className="skills-list">
      {skills.map(({ group, tools }) => (
        <div key={group}>
          <dt>{group}</dt>
          <dd>
            <ul dir="ltr" lang="en">
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function CourseList() {
  return (
    <div className="courses-list">
      {training.map(({ group, courses }) => (
        <section key={group}>
          <h3>{group}</h3>
          <ul>
            {courses.map(({ name, period }) => (
              <li key={name}>
                <bdi>{name}</bdi>
                {period && (
                  <>
                    {' '}
                    <small dir="ltr">{period}</small>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function LanguageList() {
  return (
    <dl className="languages-list">
      {languages.map(({ name, detail, period }) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>
            {detail}
            {period && (
              <>
                {' '}
                <bdi dir="ltr">({period})</bdi>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
