// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AssignCertificateCountRequest extends $dara.Model {
  /**
   * @remarks
   * The identifier of the CA certificate. Only end-entity (SUB_ROOT) CA instances are accepted. You can call the ListPcaCaCertificate operation to obtain a list of valid CAs that contain IssuerIdentifier. Required: You must specify at least one of Id and CaIdentifier. If neither is specified, the API returns MissingParameter.Id/CaIdentifier (400).
   * 
   * @example
   * 1f0167b4-ee84-XXX-49bc4d39fa68
   */
  caIdentifier?: string;
  /**
   * @remarks
   * The total number of certificate records. If this parameter is not specified, the API returns MissingParameter.CertTotalCount (400).
   * 
   * @example
   * 5
   */
  certTotalCount?: number;
  /**
   * @remarks
   * The ID of the data source to which the certificate belongs. Required: You must specify at least one of Id and CaIdentifier. If neither is specified, the API returns MissingParameter.Id/CaIdentifier (400).
   * 
   * @example
   * 33285
   */
  id?: number;
  static names(): { [key: string]: string } {
    return {
      caIdentifier: 'CaIdentifier',
      certTotalCount: 'CertTotalCount',
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caIdentifier: 'string',
      certTotalCount: 'number',
      id: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

