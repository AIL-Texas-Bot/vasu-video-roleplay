import os

repo_dir = "/Users/andy/.gemini/antigravity/scratch/vasu-video-roleplay"
files_to_dump = [
    "index.html",
    "css/style.css",
    "netlify/functions/evaluate.js",
    "netlify/functions/agent.js",
    "js/app.js",
    "js/aiRoleplay.js",
    "js/aiEvaluation.js",
    "js/conversationTracker.js",
    "js/mediaRecorder.js",
    "js/scenarios.js",
    "js/scoring.js",
    "js/sessionHistory.js"
]

output_file = "/Users/andy/.gemini/antigravity/brain/d6d299a5-850c-45be-97b7-7778367a804e/artifacts/vasu_video_roleplay_code.md"

os.makedirs(os.path.dirname(output_file), exist_ok=True)

with open(output_file, "w", encoding="utf-8") as out:
    out.write("# Vasu Video Roleplay Codebase\n\n")
    out.write("Here is the complete codebase for the AI Video Roleplay and Training app.\n\n")

    for fpath in files_to_dump:
        full_path = os.path.join(repo_dir, fpath)
        if os.path.exists(full_path):
            ext = fpath.split(".")[-1]
            if ext == "js":
                lang = "javascript"
            elif ext == "html":
                lang = "html"
            elif ext == "css":
                lang = "css"
            else:
                lang = "text"

            out.write(f"## {fpath}\n")
            out.write(f"```{lang}\n")
            with open(full_path, "r", encoding="utf-8") as f:
                out.write(f.read())
            out.write("\n```\n\n")
        else:
            out.write(f"## {fpath}\n> File not found.\n\n")

print(f"Code successfully written to {output_file}")
