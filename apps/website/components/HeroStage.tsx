/* First viewport stage: the system at work at 10:42 on one sample morning. Layered product surfaces with depth. */
import { IconAntenna, IconChecks, IconDatabase, IconPlugConnected, IconTruck } from '@tabler/icons-react';
import { ColdRoomChart } from './ColdRoomChart';
import { Drawing } from './Drawing';

export function HeroStage() {
  return (
    <div className="stage g-stage" data-aid-ui="sample" aria-label="Sample: a furnace alert at 10:42 and how it reaches a person">
      <span className="sample-tag">Sample data</span>

      <div className="stage-drawing" aria-hidden="true"><Drawing name="bridge" /></div>

      <article className="panel panel-chart">
        <header className="panel-head">
          <div>
            <p className="panel-title">Furnace 2 · Line 3</p>
            <p className="panel-sub">Faridabad plant · read by IIoT Bridge</p>
          </div>
          <span className="pill pill-alert">Above limit</span>
        </header>
        <div className="panel-reading">
          <span className="value data">868 °C</span>
          <span className="since">since <span className="data">10:42</span></span>
        </div>
        <ColdRoomChart />
        <footer className="panel-foot">
          <span><IconPlugConnected size={16} stroke={2} aria-hidden /> Modbus RTU</span>
          <span><IconAntenna size={16} stroke={2} aria-hidden /> 4G link</span>
          <span><IconDatabase size={16} stroke={2} aria-hidden /> Edge log on</span>
          <span className="sample-note">Sample readings</span>
        </footer>
      </article>

      <article className="panel panel-truck">
        <IconTruck size={20} stroke={2} aria-hidden />
        <div>
          <p className="panel-title">Truck 14 · on route</p>
          <p className="panel-sub">Engine healthy · OBD check <span className="data">08:22</span></p>
        </div>
      </article>

      <div className="phone" aria-label="Sample alert message">
        <div className="phone-notch" aria-hidden="true" />
        <p className="phone-app">AID Alerts</p>
        <div className="bubble in">
          <p><b>Furnace 2</b> is at <span className="data">868 °C</span>, above your <span className="data">850 °C</span> limit since <span className="data">10:42</span>.</p>
          <p className="bubble-actions"><span>1 Acknowledge</span><span>2 Call maintenance</span></p>
        </div>
        <div className="bubble out"><p>1</p></div>
        <p className="phone-status"><IconChecks size={14} stroke={2} aria-hidden /> Sunil acknowledged · <span className="data">10:45</span></p>
      </div>
    </div>
  );
}
