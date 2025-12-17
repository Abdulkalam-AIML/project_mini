import pandas as pd
from sklearn.linear_model import LogisticRegression
import pickle

data = pd.read_csv("student_data.csv")
X = data[['study_hours', 'attendance', 'previous_score']]
y = data['result']

model = LogisticRegression()
model.fit(X, y)

pickle.dump(model, open("model.pkl", "wb"))
print("Model trained successfully")
