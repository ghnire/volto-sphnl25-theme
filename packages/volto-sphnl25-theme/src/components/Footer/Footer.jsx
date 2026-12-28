// SemanticUI-free pre-@plone/components
import React, { useEffect, useState } from 'react';
import Api from '@plone/volto/helpers/Api/Api';
import { FormattedMessage, injectIntl } from 'react-intl';
import UniversalLink from '@plone/volto/components/manage/UniversalLink/UniversalLink';
import ftrLogo from '../../theme/media/Spark_logo_BLUE_svg.svg';
import { Container } from '@plone/components';

/**
 * Component to display the footer.
 * @function Footer
 * @param {Object} intl Intl object
 * @returns {string} Markup of the component
 */
const Footer = () => {
  const [footerLinks, setFooterLinks] = useState([]);

  useEffect(() => {
    const api = new Api();
    let active = true;

    const loadFooterLinks = async () => {
      try {
        const folder = await api.get('/footer-links');

        const items = (folder.items || []).filter(
          (item) => item['@type'] === 'Link',
        );

        const links = await Promise.all(
          items.map(async (item) => {
            try {
              const path = new URL(item['@id']).pathname;
              const details = await api.get(path);

              return {
                title: details.title,
                url: details.remoteUrl,
              };
            } catch (error) {
              // Footer links are optional; failed requests should not block rendering.
              return null;
            }
          }),
        );

        if (active) {
          setFooterLinks(links.filter((link) => link?.url));
        }
      } catch (error) {
        // Footer links are optional; failed requests should not block rendering.
      }
    };

    loadFooterLinks();

    return () => {
      active = false;
    };
  }, []);

  return (
    <footer id="footer">
      <Container className="footer">
        <div className="footer-container">
          <div className="footer-message footer-element">
            <div className="footer-element-flex">
              <div className="footer-element-flex-item">
                <img
                  className="logo"
                  alt="Spark Holland logo blue"
                  src={ftrLogo}
                />
              </div>
              <div className="footer-element-flex-item">
                <p>
                  <strong>Spark Holland B.V.</strong>
                  <br />
                  Waanderweg 40
                  <br />
                  7812HZ Emmen
                  <br />
                  The Netherlands
                </p>
                <p>
                  Phone: +31 591 631 700
                  <br />
                  E-mail: info@sparkholland.com
                </p>
                <p>KvK: 04034580</p>
              </div>
            </div>
          </div>
          <div className="footer-element">
            <ul>
              {footerLinks.map((link) => (
                <li key={link.url}>
                  <UniversalLink href={link.url}>{link.title}</UniversalLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-message footer-element">
            <div className="footer-element-flex">
              <p className="footer-message-sitename">
                <FormattedMessage
                  id="footer-message-sitename-id"
                  defaultMessage="{sparknet}"
                  values={{
                    sparknet: (
                      <FormattedMessage
                        id="Sparknet{reg} - Spark Holland Intranet site"
                        defaultMessage="Sparknet{reg} | Spark Holland Intranet site | {current_year}"
                        values={{
                          reg: <sup>®</sup>,
                          current_year: new Date().getFullYear(),
                        }}
                      />
                    ),
                  }}
                />
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

/**
 * Property types.
 * @property {Object} propTypes Property types.
 * @static
 */
Footer.propTypes = {
  /**
   * i18n object
   */
};

export default injectIntl(Footer);
