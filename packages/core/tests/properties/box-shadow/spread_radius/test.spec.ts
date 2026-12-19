/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.box-shadow'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          box-shadow: 12px 12px 2px 1px red;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.box-shadow.spread_radius',
        'Spread radius value specified as box-shadow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow',
      ),
    },
    {
      code: stripIndent`
        #id {
          box-shadow: 1px 2px 3px red 4px;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.box-shadow.spread_radius',
        'Spread radius value specified as box-shadow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow',
      ),
    },
  ],
});
