/* First viewport stage: the system at work at 10:42 on one sample morning. Layered product surfaces with depth. */
import { IconBattery3, IconChecks, IconDoor, IconDroplet, IconTruck } from '@tabler/icons-react';
import { ColdRoomChart } from './ColdRoomChart';
import { Drawing } from './Drawing';

export function HeroStage() {
  return (
    <div className="stage g-stage" data-aid-ui="sample" aria-label="Sample: a cold-room alert at 10:42 and how it reaches a person">
      <span className="sample-tag">Sample data</span>

      <div className="stage-drawing" aria-hidden="true"><Drawing name="sensor" /></div>

      <article className="panel panel-chart">
        <header className="panel-head">
          <div>
            <p className="panel-title">Cold room 2</p>
            <p className="panel-sub">Pune depot · produce</p>
          </div>
          <span className="pill pill-alert">Above limit</span>
        </header>
        <div className="panel-reading">
          <span className="value data">8.4 °C</span>
          <span className="since">since <span className="data">10:42</span></span>
        </div>
        <ColdRoomChart />
        <footer className="panel-foot">
          <span><IconDoor size={16} stroke={2} aria-hidden /> Door open</span>
          <span><IconDroplet size={16} stroke={2} aria-hidden /> <span className="data">82%</span> humidity</span>
          <span><IconBattery3 size={16} stroke={2} aria-hidden /> <span className="data">96%</span></span>
          <span className="sample-note">Sample readings</span>
        </footer>
      </article>

      <article className="panel panel-truck">
        <IconTruck size={20} stroke={2} aria-hidden />
        <div>
          <p className="panel-title">Truck 14 · reefer</p>
          <p className="panel-sub"><span className="data">3.9 °C</span> · on route to Bhiwandi</p>
        </div>
      </article>

      <div className="phone" aria-label="Sample WhatsApp alert">
        <div className="phone-notch" aria-hidden="true" />
        <p className="phone-app">AID Alerts</p>
        <div className="bubble in">
          <p><b>Cold room 2</b> is at <span className="data">8.4 °C</span>, above your <span className="data">8 °C</span> limit since <span className="data">10:42</span>. Door open.</p>
          <p className="bubble-actions"><span>1 Acknowledge</span><span>2 Call technician</span></p>
        </div>
        <div className="bubble out"><p>1</p></div>
        <p className="phone-status"><IconChecks size={14} stroke={2} aria-hidden /> Ravi acknowledged · <span className="data">10:45</span></p>
      </div>
    </div>
  );
}
