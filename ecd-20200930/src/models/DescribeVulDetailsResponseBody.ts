// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVulDetailsResponseBodyCves extends $dara.Model {
  /**
   * @remarks
   * The CVE ID.
   * 
   * @example
   * CVE-2017-6***
   */
  cveId?: string;
  /**
   * @remarks
   * The Common Vulnerability Scoring System (CVSS) score of the vulnerability, which evaluates the severity of the vulnerability. A higher score indicates a more severe vulnerability. Valid values: 0 to 10.
   * 
   * @example
   * 9.1
   */
  cvssScore?: string;
  /**
   * @remarks
   * The vulnerability summary.
   * 
   * @example
   * This update makes quality improvements to the servicing stack, which is the component that installs Windows updates. Servicing stack updates (SSUs) ensure that you have a robust and reliable servicing stack so that your devices can receive and install Microsoft updates
   */
  summary?: string;
  /**
   * @remarks
   * The vulnerability title.
   * 
   * @example
   * 2021-05 Servicing Stack Update for Windows Server 2019 for x64-based Systems (KB5003243)
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      cveId: 'CveId',
      cvssScore: 'CvssScore',
      summary: 'Summary',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cveId: 'string',
      cvssScore: 'string',
      summary: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVulDetailsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The array of vulnerability details.
   */
  cves?: DescribeVulDetailsResponseBodyCves[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      cves: 'Cves',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cves: { 'type': 'array', 'itemType': DescribeVulDetailsResponseBodyCves },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.cves)) {
      $dara.Model.validateArray(this.cves);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

