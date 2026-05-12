import streamlit as st
import pandas as pd

# =========================
# PAGE CONFIG
# =========================
st.set_page_config(
    page_title="AI Jobs Market Dashboard",
    layout="wide"
)

# =========================
# LOAD DATA
# =========================
df = pd.read_csv(
    "data/processed/ai_jobs_market_2025_2026_clean.csv"
)

# rapikan nama kolom jika ada spasi tersembunyi
df.columns = df.columns.str.strip()

# =========================
# TITLE
# =========================
st.title("AI Jobs Market Dashboard")

st.markdown("""
Dashboard analisis dataset AI Jobs Market 2025–2026  
Dikembangkan untuk membantu exploratory data analysis dan insight recommendation system.
""")

# =========================
# SIDEBAR FILTER
# =========================
st.sidebar.header("Filter Dashboard")

selected_country = st.sidebar.selectbox(
    "Pilih Negara",
    ["All"] + sorted(df["country"].unique().tolist())
)

selected_experience = st.sidebar.selectbox(
    "Pilih Experience Level",
    ["All"] + sorted(df["experience_level"].unique().tolist())
)

selected_remote = st.sidebar.selectbox(
    "Pilih Remote Work",
    ["All"] + sorted(df["remote_work"].unique().tolist())
)

# =========================
# FILTER DATASET
# =========================
filtered_df = df.copy()

if selected_country != "All":
    filtered_df = filtered_df[
        filtered_df["country"] == selected_country
    ]

if selected_experience != "All":
    filtered_df = filtered_df[
        filtered_df["experience_level"] == selected_experience
    ]

if selected_remote != "All":
    filtered_df = filtered_df[
        filtered_df["remote_work"] == selected_remote
    ]

# =========================
# OVERVIEW METRICS
# =========================
st.subheader("Overview Dataset")

col1, col2, col3, col4 = st.columns(4)

with col1:
    st.metric("Total Jobs", len(filtered_df))

with col2:
    st.metric(
        "Unique Job Titles",
        filtered_df["job_title"].nunique()
    )

with col3:
    st.metric(
        "Unique Categories",
        filtered_df["job_category"].nunique()
    )

with col4:
    st.metric(
        "Unique Countries",
        filtered_df["country"].nunique()
    )

# =========================
# DATA PREVIEW
# =========================
st.subheader("Preview Dataset")

st.dataframe(filtered_df.head())

# =========================
# EXPERIENCE LEVEL
# =========================
st.subheader("Distribusi Experience Level")

experience_counts = (
    filtered_df["experience_level"]
    .value_counts()
)

st.bar_chart(experience_counts)

# =========================
# TOP JOB CATEGORY
# =========================
st.subheader("Top Job Categories")

category_counts = (
    filtered_df["job_category"]
    .value_counts()
    .head(10)
)

st.bar_chart(category_counts)

# =========================
# TOP REQUIRED SKILLS
# =========================
st.subheader("Top Required Skills")

all_skills = (
    filtered_df["required_skills"]
    .str.split(r"\s*\|\s*")
    .explode()
    .str.strip()
)

top_skills = all_skills.value_counts().head(15)

st.bar_chart(top_skills)

# =========================
# REMOTE WORK DISTRIBUTION
# =========================
st.subheader("Distribusi Remote Work")

remote_counts = (
    filtered_df["remote_work"]
    .value_counts()
)

st.bar_chart(remote_counts)

# =========================
# SALARY ANALYSIS
# =========================
st.subheader("Rata-rata Salary per Job Category")

salary_by_category = (
    filtered_df
    .groupby("job_category")["annual_salary_usd"]
    .mean()
    .sort_values(ascending=False)
)

st.bar_chart(salary_by_category)

# =========================
# LOCATION FILTER TABLE
# =========================
st.subheader("Filter Berdasarkan Lokasi")

filtered_df["location_display"] = (
    filtered_df["city"] + ", " + filtered_df["country"]
)

selected_location = st.selectbox(
    "Pilih Lokasi",
    sorted(filtered_df["location_display"].unique())
)

location_df = filtered_df[
    filtered_df["location_display"] == selected_location
]

st.dataframe(location_df)

# =========================
# INSIGHT SECTION
# =========================
st.subheader("Insight Awal")

top_skill = top_skills.index[0]

st.markdown(f"""
### Insight Dataset
- Skill paling sering muncul adalah **{top_skill}**
- Banyak pekerjaan AI berada pada level **Senior**
- Bidang **AI Engineering** dan **Data Engineering** cukup dominan
- Sistem recommendation dapat memanfaatkan hubungan antara:
  - job category
  - required skills
  - experience level
- Remote dan hybrid work cukup sering muncul pada dataset
""")

# =========================
# FOOTER
# =========================
st.markdown("---")

st.markdown("""
Dashboard ini dikembangkan oleh tim Data Science untuk exploratory data analysis,
insight extraction, dan persiapan recommendation system FuturePath AI.
""")