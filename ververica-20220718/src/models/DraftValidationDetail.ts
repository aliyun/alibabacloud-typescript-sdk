// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DraftMetaInfoErrorDetail } from "./DraftMetaInfoErrorDetail";
import { ValidationErrorDetails } from "./ValidationErrorDetails";


export class DraftValidationDetail extends $dara.Model {
  /**
   * @remarks
   * The list of fault details for the data validation of the job draft metadata.
   */
  draftMetaInfoErrorDetails?: DraftMetaInfoErrorDetail[];
  /**
   * @remarks
   * The error details of the SQL check.
   */
  sqlErrorDetail?: ValidationErrorDetails;
  /**
   * @remarks
   * The SQL check result.
   * 
   * @example
   * VALIDATION_RESULT_VALID_INSERT_QUERY
   */
  sqlValidationResult?: string;
  static names(): { [key: string]: string } {
    return {
      draftMetaInfoErrorDetails: 'draftMetaInfoErrorDetails',
      sqlErrorDetail: 'sqlErrorDetail',
      sqlValidationResult: 'sqlValidationResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      draftMetaInfoErrorDetails: { 'type': 'array', 'itemType': DraftMetaInfoErrorDetail },
      sqlErrorDetail: ValidationErrorDetails,
      sqlValidationResult: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.draftMetaInfoErrorDetails)) {
      $dara.Model.validateArray(this.draftMetaInfoErrorDetails);
    }
    if(this.sqlErrorDetail && typeof (this.sqlErrorDetail as any).validate === 'function') {
      (this.sqlErrorDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

