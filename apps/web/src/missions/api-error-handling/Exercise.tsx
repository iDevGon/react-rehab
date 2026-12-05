import { useState } from "react";
import { useExerciseText } from "../exerciseLocale";

type Profile = {
  email: string;
  id: string;
  name: string;
  project: string;
};

async function requestProfile(shouldFail: boolean): Promise<Profile> {
  const response = await fetch(`/api/profile${shouldFail ? "?fail=true" : ""}`);

  if (!response.ok) {
    throw new Error("Could not load profile");
  }

  return response.json() as Promise<Profile>;
}

export default function Exercise() {
  const text = useExerciseText();
  const [shouldFail, setShouldFail] = useState(false);

  function loadProfile() {
    void requestProfile(shouldFail).catch(() => undefined);
  }

  return (
    <section aria-labelledby="api-title">
      <h2 id="api-title">{text("Profile Loader", "프로필 불러오기")}</h2>

      <label>
        <input
          checked={shouldFail}
          onChange={(event) => setShouldFail(event.target.checked)}
          type="checkbox"
        />
        {text("Make next request fail", "다음 요청 실패시키기")}
      </label>

      <div>
        <button onClick={loadProfile} type="button">
          {text("Load profile", "프로필 불러오기")}
        </button>
        <button onClick={loadProfile} type="button">
          {text("Retry", "재시도")}
        </button>
      </div>

      <p role="status">
        {text("No profile loaded.", "아직 불러온 프로필이 없습니다.")}
      </p>
    </section>
  );
}
