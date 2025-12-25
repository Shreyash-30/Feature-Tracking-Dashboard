import React from "react"
import FeatureDashboard from "./Components/FeatureDashboard"
import './App.css'

const features = [
  {
    id: 1,
    name: "Dark Mode",
    status: "on",
    rollout: 100
  },
  {
    id: 2,
    name: "New Checkout",
    status: "off",
    rollout: 0,
    dependsOn: 5
  },
  {
    id: 3,
    name: "AI Search",
    status: "beta",
    rollout: 10
  },
  {
    id: 4,
    name: "Recommendations Engine",
    status: "on",
    rollout: 60
  },
  {
    id: 5,
    name: "Payment V2",
    status: "on",
    rollout: 100
  }
];

function App() {
 

  return (
    <>
     <div >
      <FeatureDashboard features={features} />

     </div>
    </>
  )
}

export default App
