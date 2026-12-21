import InnerNavbar from '../components/InnerNavbar';
import Footer from '../components/Footer';
import {
  Reveal,
  TextReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from '../components/MotionPrimitives';
import './AdmissionProcedure.css';

export default function AdmissionProcedure({ onOpenEnquiry }) {
  return (
    <>
      <InnerNavbar
        pageTitle="ADMISSION PROCEDURE"
        activeMenu="ADMISSIONS"
        onOpenEnquiry={onOpenEnquiry}
      />

      <main className="admission-main-content">
        <div className="admission-container">
          <div className="admission-page-header">
            <Reveal variant="fadeUp" immediate>
              <span className="section-eyebrow">Admissions</span>
            </Reveal>
            <TextReveal
              text="Admission Procedure"
              as="h1"
              className="admission-page-title"
              immediate
              delay={0.05}
            />
            <AnimatedDivider delay={0.18} />
          </div>

          <Reveal variant="fadeUp" immediate safe className="admission-card">
            <Reveal variant="fadeUp" immediate delay={0.08}>
              <h2 className="admission-section-heading">
                1. Procure the prospectus and register your ward
              </h2>
              <p className="admission-text">
                Procure the prospectus from the school office on any working day between 9.00 am and
                2.00 pm. It can either be collected personally or a proxy can be deputed to collect
                the same on your behalf. The set of forms (in the prospectus) need to be submitted
                with necessary documents for registration. On submission of the registration form to
                the front desk of the school, necessary information shall be intimated to you.
              </p>
            </Reveal>

            <Reveal variant="fadeUp" safe delay={0.06}>
              <h2 className="admission-section-heading">2. Online Registration Facility</h2>
              <p className="admission-text">
                Please log on to <strong>https://www.emeraldakola.com/admission-procedure.php</strong>{' '}
                for availing online registration facility. Please furnish the details requested.
                Please click the payment and registration option for completing the online
                registration process. On successful completion of the procedure, a confirmation mail
                will be sent to you. The parent must visit the school front office (with the online
                generated receipt which also has the registration number) to complete the pre admission
                formalities beyond which necessary information shall be intimated to you by the front
                office.
              </p>
            </Reveal>

            <Reveal variant="fadeUp" safe delay={0.06}>
              <h2 className="admission-section-heading">Documents required for Registration</h2>
            </Reveal>
            <StaggerGroup as="ul" className="admission-doc-list" stagger={0.05} safe>
              <StaggerItem as="li" y={12}>1. Transfer Certificate - In Original (From Class II Onwards)</StaggerItem>
              <StaggerItem as="li" y={12}>2. Caste Certificate (If Applicable)</StaggerItem>
              <StaggerItem as="li" y={12}>3. Birth Certificate - In Original (Upto class I)</StaggerItem>
              <StaggerItem as="li" y={12}>4. Migration Certificate (XI)</StaggerItem>
              <StaggerItem as="li" y={12}>5. Aadhar Card (Optional)</StaggerItem>
              <StaggerItem as="li" y={12}>6. Report Card</StaggerItem>
              <StaggerItem as="li" y={12}>7. Latest Photographs (Name mentioned backside)</StaggerItem>
            </StaggerGroup>

            <Reveal variant="fadeUp" safe delay={0.06}>
              <h2 className="admission-section-heading">Interaction Schedule</h2>
              <p className="admission-text">
                On submission form, date &amp; time of interaction will be intimated. On the day of
                interaction, child has to visit the school along with both the parents at the
                scheduled allotted time.
              </p>
            </Reveal>

            <Reveal variant="fadeUp" safe delay={0.06}>
              <h2 className="admission-section-heading">Admission</h2>
              <p className="admission-text">
                After successful interaction, ward would be granted provisional admission and will have
                to complete the balance process and deposit the fees within the given time.
                <br />
                The admission shall be considered as provisional till such time all the relevant
                documents are submitted and the process is completed within the given stipulated time.
              </p>
            </Reveal>

            <Reveal variant="fadeUp" safe delay={0.06}>
              <h2 className="admission-section-heading">Documents Required for Admission.</h2>
            </Reveal>
            <StaggerGroup as="ul" className="admission-doc-list" stagger={0.05} safe>
              <StaggerItem as="li" y={12}>1. Transfer Certificate - In Original (From Class II Onwards)</StaggerItem>
              <StaggerItem as="li" y={12}>2. Caste Certificate (If Applicable)</StaggerItem>
              <StaggerItem as="li" y={12}>3. Birth Certificate - In Original (Upto class I)</StaggerItem>
              <StaggerItem as="li" y={12}>4. Migration Certificate (XI)</StaggerItem>
              <StaggerItem as="li" y={12}>5. Aadhar Card (Optional)</StaggerItem>
              <StaggerItem as="li" y={12}>6. Report Card</StaggerItem>
              <StaggerItem as="li" y={12}>7. Latest Photographs (Name mentioned backside)</StaggerItem>
            </StaggerGroup>
          </Reveal>

          <Reveal variant="fadeUp" safe className="admission-card">
            <p className="table-group-label" style={{ marginTop: 0 }}>
              AGE CRITERIA FOR ADMISSIONS 2022-2023
            </p>
            <div className="table-responsive-wrap">
              <table className="ehs-data-table left-align ehs-table-animated">
                <thead>
                  <tr>
                    <th colSpan={3}>AGE CRITERIA FOR ADMISSIONS 2022-2023</th>
                  </tr>
                  <tr>
                    <th>Class</th>
                    <th>Year Of Birth</th>
                    <th>As On 30th Sept,2022</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>PN</strong>
                    </td>
                    <td>
                      Child should have completed 3 years as on 30th Sept, 2022 i.e. the child must
                      be born on or before 30thSept, 2016.
                    </td>
                    <td>3 Years</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>NUR</strong>
                    </td>
                    <td>
                      Child should have completed 4 years as on 30th Sept, 2022 i.e. the child must
                      be born on or before 30thSept, 2015.
                    </td>
                    <td>4 Years</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>PREP</strong>
                    </td>
                    <td>
                      Child should have completed 5 years, as on 30th Sept, 2022 i.e. the child must
                      be born on or before 30thSep, 2014.
                    </td>
                    <td>5 Years</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>I</strong>
                    </td>
                    <td>
                      Child should have completed 6 years, as on 30th Sept, 2022 i.e. the child must
                      be born on or before 30th Sept, 2013.
                    </td>
                    <td>6 Years</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="table-group-label">SUBJECT CHOICE IN GRADE XI &amp; XII (2022-2023)</p>
            <div className="table-responsive-wrap" style={{ maxWidth: '740px' }}>
              <table className="ehs-data-table subject-table ehs-table-animated">
                <thead>
                  <tr>
                    <th colSpan={6} className="stream-banner">
                      Science Stream
                    </th>
                  </tr>
                  <tr>
                    <th colSpan={2} className="group-header">
                      Compulsory Subjects
                    </th>
                    <th colSpan={2} className="group-header">
                      Optional Subject - 1 (Any One)
                    </th>
                    <th colSpan={2} className="group-header">
                      Optional Subject - 2 (Any One)
                    </th>
                  </tr>
                  <tr>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>301</td>
                    <td>English Core</td>
                    <td>044</td>
                    <td>Biology</td>
                    <td>083</td>
                    <td>Computer Science</td>
                  </tr>
                  <tr>
                    <td>042</td>
                    <td>Physics</td>
                    <td>041</td>
                    <td>Mathematics</td>
                    <td>048</td>
                    <td>Physical Education</td>
                  </tr>
                  <tr>
                    <td>043</td>
                    <td>Chemistry</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="table-responsive-wrap" style={{ maxWidth: '740px' }}>
              <table className="ehs-data-table subject-table ehs-table-animated">
                <thead>
                  <tr>
                    <th colSpan={4} className="stream-banner">
                      Commerce Stream
                    </th>
                  </tr>
                  <tr>
                    <th colSpan={2} className="group-header">
                      Compulsory Subjects
                    </th>
                    <th colSpan={2} className="group-header">
                      Optional Subject - 1 (Any One)
                    </th>
                  </tr>
                  <tr>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>301</td>
                    <td>English Core</td>
                    <td>065</td>
                    <td>Informatics Practices</td>
                  </tr>
                  <tr>
                    <td>055</td>
                    <td>Accountancy</td>
                    <td>048</td>
                    <td>Physical Education</td>
                  </tr>
                  <tr>
                    <td>054</td>
                    <td>Business Study</td>
                    <td>041</td>
                    <td>Mathematics</td>
                  </tr>
                  <tr>
                    <td>030</td>
                    <td>Economics</td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="table-group-label">SUBJECT CHOICE IN GRADE IX (2022-2023)</p>
            <div className="table-responsive-wrap" style={{ maxWidth: '740px' }}>
              <table className="ehs-data-table subject-table ehs-table-animated">
                <thead>
                  <tr>
                    <th colSpan={4} className="stream-banner">
                      Grade 9
                    </th>
                  </tr>
                  <tr>
                    <th colSpan={2} className="group-header">
                      Compulsory Subjects
                    </th>
                    <th colSpan={2} className="group-header">
                      Optional Subject - 1 (Any One)
                    </th>
                  </tr>
                  <tr>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>101</td>
                    <td>English Language &amp; Literature</td>
                    <td>085</td>
                    <td>Hindi Course - B</td>
                  </tr>
                  <tr>
                    <td>086</td>
                    <td>Science</td>
                    <td>122</td>
                    <td>Sanskrit</td>
                  </tr>
                  <tr>
                    <td>041</td>
                    <td>Mathematics</td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>087</td>
                    <td>Social Studies</td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="table-group-label">SUBJECT CHOICE IN GRADE X (2022-2023)</p>
            <div className="table-responsive-wrap" style={{ maxWidth: '740px' }}>
              <table className="ehs-data-table subject-table ehs-table-animated">
                <thead>
                  <tr>
                    <th colSpan={4} className="stream-banner">
                      Grade 10
                    </th>
                  </tr>
                  <tr>
                    <th colSpan={2} className="group-header">
                      Compulsory Subjects
                    </th>
                    <th colSpan={2} className="group-header">
                      Optional Subject - 1 (Any One)
                    </th>
                  </tr>
                  <tr>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                    <th>SUBJECT CODE</th>
                    <th>SUBJECT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>101</td>
                    <td>English Language &amp; Literature</td>
                    <td>085</td>
                    <td>Hindi Course - B</td>
                  </tr>
                  <tr>
                    <td>086</td>
                    <td>Science</td>
                    <td>122</td>
                    <td>Sanskrit</td>
                  </tr>
                  <tr>
                    <td>041</td>
                    <td>Mathematics</td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>087</td>
                    <td>Social Studies</td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="table-group-label">SUBJECT CHOICE IN GRADE VI to VIII (2022-2023)</p>
            <div className="table-responsive-wrap" style={{ maxWidth: '740px', marginBottom: 0 }}>
              <table className="ehs-data-table subject-table ehs-table-animated">
                <thead>
                  <tr>
                    <th colSpan={2} className="stream-banner">
                      Grade 6 to 8
                    </th>
                  </tr>
                  <tr>
                    <th colSpan={2} className="stream-banner">
                      3rd Language Subject option available
                    </th>
                  </tr>
                  <tr>
                    <th className="group-header">Compulsory Subjects</th>
                    <th className="group-header">Compulsory Subjects</th>
                  </tr>
                  <tr>
                    <th>SUBJECTS</th>
                    <th>SUBJECTS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>English</td>
                    <td>Sanskrit</td>
                  </tr>
                  <tr>
                    <td>Hindi</td>
                    <td>Marathi</td>
                  </tr>
                  <tr>
                    <td>Mathematics</td>
                    <td>Computer</td>
                  </tr>
                  <tr>
                    <td>Social Studies</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>Science</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </main>

      <Footer onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}
