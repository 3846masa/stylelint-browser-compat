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
        features: ['properties.isolation'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          isolation: isolate;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.isolation.isolate',
        '"isolate" value specified as isolation',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/isolation',
      ),
    },
  ],
});
