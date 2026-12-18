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
        features: ['properties.interpolate-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          interpolate-size: numeric-only;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.interpolate-size.numeric-only',
        '"numeric-only" value specified as interpolate-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size',
      ),
    },
  ],
});
