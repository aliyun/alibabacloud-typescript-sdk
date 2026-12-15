// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppWebsiteRequirementAnalysisForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The Markdown content of the website requirement analysis for the original customer website building conversation. This field is returned only when the status is READY.
   * 
   * @example
   * Build a corporate website to showcase products and contact information
   */
  analysisDetail?: string;
  /**
   * @remarks
   * The analysis status. Valid values:
   * - READY: The analysis is completed.
   * - EMPTY: No customer history is available.
   * - PENDING: The analysis is in progress. You can query the same instance later.
   * - FAILED: The analysis failed.
   * 
   * @example
   * READY
   */
  analysisStatus?: string;
  /**
   * @remarks
   * The customer input revision identifier. This field is returned only when the status is READY.
   * 
   * @example
   * rev-1
   */
  inputRevision?: string;
  static names(): { [key: string]: string } {
    return {
      analysisDetail: 'AnalysisDetail',
      analysisStatus: 'AnalysisStatus',
      inputRevision: 'InputRevision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisDetail: 'string',
      analysisStatus: 'string',
      inputRevision: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppWebsiteRequirementAnalysisForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The website requirement analysis result, which includes the analysis status. When the analysis is complete, the requirement analysis content and input revision identifier are returned.
   */
  module?: GetAppWebsiteRequirementAnalysisForPartnerResponseBodyModule;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 12345678-1234-1234-1234-123456789ABC
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      module: 'Module',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      module: GetAppWebsiteRequirementAnalysisForPartnerResponseBodyModule,
      requestId: 'string',
    };
  }

  validate() {
    if(this.module && typeof (this.module as any).validate === 'function') {
      (this.module as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

