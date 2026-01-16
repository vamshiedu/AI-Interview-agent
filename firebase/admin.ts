import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// Initialize Firebase Admin SDK
function initFirebaseAdmin() {
  const apps = getApps();

  if (!apps.length) {
    initializeApp({
      credential: cert({
        projectId: "ai-agent-b42db",
        clientEmail: "firebase-adminsdk-fbsvc@ai-agent-b42db.iam.gserviceaccount.com",
        // Replace newlines in the private key
        privateKey: "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDX4AAHRYBK03nG\niDOmIlMUfwwwibI0N0LoJ2BSAEoc+JpoM6jGHwlCwsGwTp35XIzu5mVF7VEj7myK\ngKMCOKCPe/NiRMsXlFC+m8uaL1HlgMh0BnPjO42qQcx6DUDGfiCvv/48kIqBqzgU\nzHDLe9a+hwcuLfT9G0nLfuZ+8+wtDc9zKRITPIT35tlueYzKn1smL+gsAyKzSV++\nvATowqb2Jym+OhWsaT1MDKe9Sj7tNmOnVBMAdGk4XMWW6Fhr0RMk5epPbS/OZDNz\nj1EeLDzFmf3NuEzF1dTjk+NI+9toewX3Whsh+57GeOVGFE7zRL/RyMLXJfh43QAN\nQbyLu5knAgMBAAECggEAKConpzKxs3pUSnF19p+lSId426EK9HchrjMBU1B1eZ1x\nkRinerE0lmTJB8Yg00/6csqQJioI8j/+luhnK9cgXIHp3ytAhDMWsNgo0heiy6oh\n4aB/uFQQwBA8/KpxllzKNRjqMxeLhaO3K/t7swhoBIv39IodbmhA2ylRtmYo15rG\nCtNqWw9pZCnhiBS6QcxGvd67yrCM7YvwmkVPi/hm/oQz6/YixGPsaUshIA5D6Uj8\nZ3KeMz9rJN3VRR6DpULbrLWgvWUx4RgLRXsjayZBf3Q1TnP16pdzpI0T1/7cV8Wy\nRsY8AntjOCyyziFeSEjbwYvCEYZi+Zm5SDYlor6jqQKBgQD6YPb771adqPclxPKs\n2/7o1K8UswL+cXaTdNl6ukBVff1sb0EPpg84PdiYmnXi6ITwyriCFQvbB9WxTbFj\nAetQ12tlX19tACJQxnMRzXSu+7GegjnsqphdUEtzt/Ix0CTEv5Wt0jfdjVBtLmh/\nwrFUXiPxozuhGMStcUuWcap5iQKBgQDcuLorwT+YJVm1/lHC5VNKNGpbtaBXBT7o\nVU7TAbe9f/Kuk8LPaAPx/Nb9rMySMcAJPQPq5/PI3+BrcmaG/FtqR9Mbnem6Ztaw\nWeY9hlLUCGpVxTdCH+9p/du/e1B4hwahiDVnjfFh+qXXBiW3qXCeuRgjogYF37Uq\nsGFkuJfBLwKBgQClNsijM6o2/KCg9pWfhMdvAbDJ+tm15k71PDyppC8BetJ38+29\nkrkmRoEfKYUyhnX6ofogNB0PmdrjVT4A8+o//PXr/YPtXBJItLqHe8hMEt+AlbP9\nPBCwOmSfZjjVr+AjR7xP55BfjHkOonnoHCOBZWFYeHrHcZ2OSV00V6rC6QKBgQC1\nf8W/YyqrLtOFXzrWfAMweseW4FSYGj0via7Gvpvb3RGvUtwX911/KL2VXfneocBb\nGGxXRyNlZAtD74+1omB9ldBX3lOrLxONcm9s2j7UEpN2MjUNT/tseg6wd3OlmMrw\nG3Rm0gbS3exvU6PCUjfEnUnnSz2OqPVtxBpiW5SWiwKBgFOYnW4Jr1cHIpMUhZlb\neOMFd9vHKMiSpaTW9z0qTjL2wT77Mt5yoAga4u36LxcLmQ5bSlBh23PPCvQ1mCuM\naKA/KUX/gyNSX5KCeN96XgqRIYAAt2MatqbqNsQa+9/vcRo5ZPSqJP3H3PMUukb7\n/fDw2wd+P/jyO3O99trkIGSu\n-----END PRIVATE KEY-----\n",
      }),
    });
  }

  return {
    auth: getAuth(),
    db: getFirestore(),
  };
}

export const { auth, db } = initFirebaseAdmin();
