
import type { Project } from "./types";
import { createTech } from "./helpers";

export const stockprediction: Project = {
  slug: "stockprediction",
  name: "Stock Prediction",
  category: "Machine Learning · Financial Analysis · Data Visualization",
  status: "Completed",

  summary:
    "A quantitative stock analysis and forecasting platform combining LSTM-based return prediction, Monte Carlo simulation, historical financial analysis, and model reliability evaluation.",

  cardSummary:
    "An LSTM-powered stock research platform featuring recursive forecasting, Monte Carlo simulation, walk-forward backtesting, and interactive financial analytics.",

  github: "https://github.com/JayarthaSengupta/Stock-Prediction-FinTech",

  stack: [
    // Python — Data Acquisition & Analysis
    createTech(
      "Python",
      "Implements the financial analysis, data processing, and machine-learning pipeline.",
      "Provides the ecosystem and libraries required to build the complete quantitative research workflow."
    ),
    createTech(
      "yfinance",
      "Retrieves approximately five years of historical stock-market data.",
      "Provides convenient access to Yahoo Finance historical market data."
    ),
    createTech(
      "Pandas",
      "Structures, validates, and processes historical financial datasets.",
      "Simplifies time-series manipulation, rolling calculations, and financial data aggregation."
    ),
    createTech(
      "Matplotlib",
      "Generates analytical charts and graphs within the Python research scripts.",
      "Provides control over the visualization of historical prices, returns, and forecasting outputs."
    ),
    createTech(
      "Seaborn",
      "Visualizes monthly return patterns through calendar-based heatmaps.",
      "Simplifies the comparison of historical monthly performance and seasonal return patterns."
    ),

    // Machine Learning & Forecasting
    createTech(
      "TensorFlow",
      "Provides the computational framework for training and executing the forecasting model.",
      "Supports neural-network training and stochastic model inference."
    ),
    createTech(
      "Keras",
      "Implements and trains the two-layer LSTM architecture.",
      "Provides a modular API for defining recurrent layers, dropout, and training callbacks."
    ),
    createTech(
      "Scikit-learn",
      "Supports data preprocessing and forecasting evaluation.",
      "Provides established utilities for numerical scaling and model performance metrics."
    ),
    createTech(
      "LSTM",
      "Learns sequential patterns from historical daily stock returns.",
      "Uses recurrent connections to process time-dependent financial observations."
    ),
    createTech(
      "Monte Carlo",
      "Generates multiple stochastic forecast paths using Monte Carlo dropout during inference.",
      "Helps examine forecast uncertainty through distributions rather than relying on a single predicted price."
    ),

    // Frontend & Visualization
    createTech(
      "Next.js",
      "Provides the dashboard application structure and server-side rendering.",
      "Organizes the frontend into reusable components while supporting server-side data access."
    ),
    createTech(
      "React",
      "Builds reusable dashboard components and manages interface state.",
      "Enables modular interface development and interactive dashboard functionality."
    ),
    createTech(
      "TypeScript",
      "Defines dashboard data structures and component contracts.",
      "Maintains consistency between Python-generated JSON data and frontend components."
    ),
    createTech(
      "Plotly.js",
      "Renders interactive financial charts and forecasting visualizations.",
      "Provides interactive charting, responsive layouts, and detailed data exploration."
    ),

    // Data Storage & Exchange
    createTech(
      "CSV",
      "Stores historical OHLCV market data for the analysis pipeline.",
      "Provides a simple and portable format for persisting the acquired financial dataset."
    ),
    createTech(
      "JSON",
      "Transfers financial analysis, forecasting, and evaluation outputs to the frontend.",
      "Provides a structured data-exchange format between Python and JavaScript."
    ),
  ],

  details: [
    {
      title: "Overview",
      paragraphs: [
        "Stock Prediction is a quantitative stock analysis and forecasting application that uses an LSTM-based deep learning model to forecast stock prices and generate conditional BUY, HOLD, or AVOID indications.",
        "The platform combines historical financial analysis, recursive forecasting, Monte Carlo simulation, and historical model evaluation within an interactive Next.js dashboard. It is designed to provide additional analytical information for investment decision-making rather than relying on a predicted price alone."
      ],
    },

    {
      title: "Architecture & Engineering",
      paragraphs: [
        "The application follows a Python-based research architecture with a separate Next.js presentation layer. Python handles historical data processing, financial indicator calculations, LSTM training, forecasting, and model evaluation.",
        "A pipeline orchestration layer coordinates the analytical scripts and exports their actual outputs into a structured JSON dataset. The Next.js frontend reads this dataset through Node.js filesystem APIs and presents the results through reusable React components and Plotly visualizations."
      ],
      bullets: [
        "Data acquisition: Yahoo Finance integration through yfinance.",
        "Research backend: Python, Pandas, and TensorFlow/Keras.",
        "Forecasting: Two-layer LSTM with recursive prediction and Monte Carlo dropout.",
        "Pipeline orchestration: Coordinates financial analysis, forecasting, and evaluation.",
        "Data integration: Structured JSON export between Python and Next.js.",
        "Frontend: Next.js, React, and TypeScript.",
        "Visualization: Interactive Plotly financial charts."
      ],
    },

    {
      title: "Workflow & Pipeline",
      paragraphs: [
        "The research workflow is divided into three phases, followed by pipeline orchestration and dashboard integration."
      ],
      bullets: [
        "Phase 0 — Data Acquisition: Retrieves approximately five years of historical stock data, prepares OHLCV observations, and persists the dataset as CSV.",
        "Phase 1 — Financial Analysis: Calculates daily returns, rolling volatility, moving averages, ATR, yearly performance, monthly returns, and calendar-based seasonality.",
        "Phase 2 — LSTM Forecasting: Trains the return-based LSTM model, performs recursive multi-step forecasting, and generates 200 Monte Carlo dropout forecast paths.",
        "Historical Evaluation: Performs expanding-window walk-forward backtesting across 5, 10, 20, 30, and 60 trading-day horizons.",
        "Pipeline Export: Captures analytical and forecasting outputs and serializes them into dashboard.json.",
        "Dashboard Integration: The Next.js frontend consumes the exported JSON and renders the financial research and forecasting results."
      ],
    },

    {
      title: "Engineering Focus",
      paragraphs: [
        "A major engineering consideration was ensuring that the forecasting model was evaluated against historical observations without introducing future-data leakage. The implementation uses chronological validation and expanding-window walk-forward backtesting.",
        "The forecasting process also required handling recursive prediction errors and generating multiple stochastic forecast paths through Monte Carlo dropout. Model performance is assessed against naive forecasting baselines before allowing the application to produce an investment indication."
      ],
      bullets: [
        "Chronological training and validation to reduce temporal data leakage.",
        "Recursive multi-step forecasting using predicted daily returns.",
        "Monte Carlo dropout for stochastic forecast-path generation.",
        "Expanding-window walk-forward backtesting across multiple horizons.",
        "MAE, RMSE, directional accuracy, Brier scores, and probability calibration.",
        "Comparisons against naive price and historical-frequency baselines.",
        "Conditional model qualification based on historical evaluation.",
        "Confidence-based recommendation logic that defaults to HOLD when the model's evaluation does not provide sufficient evidence for an actionable indication."
      ],
    },

    {
      title: "Personal Application & Disclaimer",
      paragraphs: [
        "The application was developed primarily for personal use as an additional source of analytical information within a broader investment decision-making process. It was designed to support my own investment research by combining historical market behaviour, statistical analysis, and experimental forecasting.",
        "During personal use, I achieved approximately 16% profit over a six-month period. This was a personal investment outcome resulting from the broader decision-making process and should not be interpreted as a return independently generated or guaranteed by the forecasting model.",
        "The application is an experimental quantitative research and decision-support tool, not an autonomous trading system or a standalone investment recommendation service. Its forecasts are subject to model limitations, and historical performance does not guarantee future results."
      ],
      bullets: [
        "Forecast percentiles represent empirical Monte Carlo model-output distributions, not guaranteed confidence intervals.",
        "Walk-forward backtesting evaluates historical performance but does not guarantee future predictive accuracy.",
        "The recommendation logic considers model reliability before issuing an actionable indication.",
        "When predictive confidence is insufficient, the application defaults to HOLD rather than presenting an unreliable BUY or AVOID indication."
      ],
    },
  ],

  media: {
  cardImage: {
    src: "/projects/stock-prediction/LandingPage.png",
    alt: "Stock Prediction application dashboard",
    title: "Application Preview",
  },
  screenshots: [
    {
      src: "/projects/stock-prediction/LandingPage.png",
      alt: "Main dashboard of the Stock Prediction application",
      title: "Application Dashboard",
      caption: "An overview of the stock analysis and forecasting interface.",
    },
    {
      src: "/projects/stock-prediction/ExploratoryAnalysis.png",
      alt: "Exploratory analysis of historical stock market data",
      title: "Exploratory Analysis",
      caption: "Historical performance, volatility, returns, and seasonal patterns.",
    },
    {
      src: "/projects/stock-prediction/LSTMForecast.png",
      alt: "LSTM model stock forecasting visualization",
      title: "LSTM Forecast",
      caption: "Recursive forecasting using an LSTM model trained on historical daily returns.",
    },
    {
      src: "/projects/stock-prediction/30DayMeanForecast.png",
      alt: "Thirty-day mean stock price forecast",
      title: "30-Day Forecast",
      caption: "The mean projected price across stochastic forecast paths.",
    },
  ],
},
};
