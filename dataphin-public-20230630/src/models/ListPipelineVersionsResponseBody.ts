// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPipelineVersionsResponseBodyDataVersions extends $dara.Model {
  /**
   * @remarks
   * The submission comment.
   * 
   * @example
   * Adjust the daily scheduling time to 04:00
   */
  comment?: string;
  /**
   * @remarks
   * Specifies whether the version is published. Valid values: true: Published. false: Not published.
   * 
   * @example
   * true
   */
  published?: boolean;
  /**
   * @remarks
   * The submission time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1767225600000
   */
  submitTime?: number;
  /**
   * @remarks
   * The display name of the submitter. Do not use this field if the user ID is required.
   * 
   * @example
   * Zhang San
   */
  submitter?: string;
  /**
   * @remarks
   * The submitted version.
   * 
   * @example
   * 8
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      published: 'Published',
      submitTime: 'SubmitTime',
      submitter: 'Submitter',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      published: 'boolean',
      submitTime: 'number',
      submitter: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPipelineVersionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Returns up to 100 recent submit records in descending order of Version, excluding unsubmitted drafts. The first record is the latest submission, which may not be published in dual-environment projects.
   */
  versions?: ListPipelineVersionsResponseBodyDataVersions[];
  static names(): { [key: string]: string } {
    return {
      versions: 'Versions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      versions: { 'type': 'array', 'itemType': ListPipelineVersionsResponseBodyDataVersions },
    };
  }

  validate() {
    if(Array.isArray(this.versions)) {
      $dara.Model.validateArray(this.versions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPipelineVersionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The backend response code.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The list of submitted versions.
   */
  data?: ListPipelineVersionsResponseBodyData;
  /**
   * @remarks
   * The HTTP response code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * Invalid parameter
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 82E78D6B-AA8F-1FEF-8AA3-5C9DA2A79140
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListPipelineVersionsResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

