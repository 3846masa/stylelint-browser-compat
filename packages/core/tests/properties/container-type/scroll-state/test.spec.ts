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
        features: ['properties.container-type'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          container-type: scroll-state;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.container-type.scroll-state',
        '"scroll-state" value specified as container-type',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type',
      ),
    },
  ],
});
