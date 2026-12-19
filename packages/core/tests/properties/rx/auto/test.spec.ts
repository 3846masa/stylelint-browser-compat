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
        features: ['properties.rx'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rx: auto;
        }
      `,
      line: 2,
      column: 7,
      endLine: 2,
      endColumn: 11,
      message: messages.rejected(
        'properties.rx.auto',
        '"auto" value specified as rx',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rx',
      ),
    },
  ],
});
