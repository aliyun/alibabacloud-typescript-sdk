// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMontageJobResponseBodyMontageJob extends $dara.Model {
  /**
   * @remarks
   * The ID of the parent montage task.
   * 
   * @example
   * montage_7a91****b5c6
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the editing project.
   * 
   * @example
   * 6f2d****42aa
   */
  projectId?: string;
  /**
   * @remarks
   * The list of final videos. The value is a JSON array string that contains fields such as Url, MediaId, and Duration. The duration is measured in seconds.
   * 
   * @example
   * [{"MediaId":"92e2****23d2","Url":"https://example.com/montage/output.mp4","Duration":30}]
   */
  resultUrls?: string;
  /**
   * @remarks
   * The current stage of the task. Valid values: ShotsScript, MaterialSupplement, EditAssemble, and Completed.
   * 
   * @example
   * Completed
   */
  stage?: string;
  /**
   * @remarks
   * The status of the task. Valid values: Queued, Running, Succeeded, and Failed.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @remarks
   * The list of timelines returned when only timelines are output. The value is a JSON array string that contains fields such as TimelineId and DownloadURL.
   * 
   * @example
   * [{"TimelineId":"92c5****20ab","DownloadURL":"https://example.com/montage/timeline.json"}]
   */
  timelines?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      projectId: 'ProjectId',
      resultUrls: 'ResultUrls',
      stage: 'Stage',
      status: 'Status',
      timelines: 'Timelines',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      projectId: 'string',
      resultUrls: 'string',
      stage: 'string',
      status: 'string',
      timelines: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMontageJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The intelligent video montage task information.
   */
  montageJob?: GetMontageJobResponseBodyMontageJob;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 07F3****BD42
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      montageJob: 'MontageJob',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      montageJob: GetMontageJobResponseBodyMontageJob,
      requestId: 'string',
    };
  }

  validate() {
    if(this.montageJob && typeof (this.montageJob as any).validate === 'function') {
      (this.montageJob as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

