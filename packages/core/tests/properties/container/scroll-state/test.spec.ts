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
        features: ['properties.container'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          container: scroll-state;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.container.scroll-state',
        '"scroll-state" value specified as container',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container',
      ),
    },
  ],
});
